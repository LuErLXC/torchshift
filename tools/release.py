"""Build TorchShift offline from the guides and exercise files. Python 3.10+."""
import argparse
import base64
import hashlib
from html import escape
import io
import json
from pathlib import Path, PurePosixPath
import re
import subprocess
from urllib.parse import unquote
import zipfile

ROOT = Path(__file__).resolve().parents[1]
VERSION = 'v1.0.1'
HTML = ROOT / 'docs/index.html'
EXAMPLES = ROOT / 'examples'
FILES = ['PROJECT.md','SPECIALIST.md','DELIVERY.md','HANDOFF.md']
LANGS = {'zh':'zh-CN','en':'en'}

def read(path):
    return path.read_text(encoding='utf-8').strip()

def require(ok, msg):
    if not ok:
        raise ValueError(msg)

def encoded(buf):
    return base64.b64encode(buf).decode('ascii')

def archive(pairs, store=False):
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, 'w') as out:
        for key, raw in sorted(pairs):
            path = PurePosixPath(key)
            require('..' not in path.parts and not path.is_absolute(), key)
            info = zipfile.ZipInfo(key, (2026,12,28,0,0,0))
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            info.compress_type = zipfile.ZIP_STORED if store else zipfile.ZIP_DEFLATED
            out.writestr(info, raw)
    return buf.getvalue()

def blocks(path):
    return re.findall(r'^```text\n(.*?)\n```[ \t]*$',read(path),re.M|re.S)

def guide_files(lang):
    files = sorted((ROOT/lang).glob('*.md'))
    require([p.name[:2] for p in files] == [f'{i:02}' for i in range(6)], f'{lang}: expected 00 through 05')
    return files

def case_zip(lang,case):
    base=EXAMPLES/'day-two'/lang/case
    require(sorted(p.name for p in base.iterdir()) == sorted(FILES),str(base))
    return archive([(case+'/'+name,(base/name).read_bytes()) for name in FILES],True)

def contents():
    result={}
    for code,lang in LANGS.items():
        paths=guide_files(lang)
        home=ROOT/('README.md' if code=='en' else 'README.zh-CN.md')
        first=EXAMPLES/f'first-check.{lang}.md'
        intro=blocks(first)
        overview=blocks(home)
        examples=re.findall(r'^> (.+)$',read(first),re.M)
        require(len(overview)==1 and len(intro)==1 and len(examples)==1,f'Check starter in {home}, sample and reply in {first}')
        short=blocks(paths[0])
        challenge=EXAMPLES/f'challenge.{lang}.md'
        quiz=blocks(challenge)
        criteria=re.findall(r'^[1-5]\. \*\*(.+?)\*\*\s+([^\n]+)$',read(challenge),re.M)
        day=blocks(EXAMPLES/f'day-two.{lang}.md')
        require((len(short),len(quiz),len(criteria),len(day))==(3,3,10,5),f'Check the Markdown prompt blocks for {lang}')
        result[code]={'overview':overview[0],'demo':intro[0],'sample':examples[0],'first':short,'start':read(paths[1]),'take':read(paths[5]),
            'relay':{'write':quiz[0],'read':quiz[1],'criteria':criteria[:5]},
            'mail':{'prompt':quiz[2],'criteria':criteria[5:]},
            'day':{'short':day[0],'resume':day[3],
                'museum':{'title':'展馆导览' if code=='zh' else 'Museum audio guide','line':day[1]},
                'course':{'title':'课后资料' if code=='zh' else 'Course materials','line':day[2]}},
            'pictures':['data:image/png;base64,'+encoded((ROOT/f'assets/{n}.{lang}.png').read_bytes()) for n in ('rescue','choice')],
            'zips':{case:encoded(case_zip(lang,case)) for case in ('museum','course')}}
    return result

def page():
    data=json.dumps(contents(),separators=(',',':'),ensure_ascii=False).replace('<',r'\u003c')
    ui=ROOT/'tools/ui'
    mit = escape(read(ROOT/'LICENSES/MIT.txt'))
    return (read(ui/'template.html').replace('__MIT__',mit)
            .replace('__DATA__',data).replace('__CODE__',read(ui/'app.js'))+'\n').encode()

def check():
    require(HTML.read_bytes()==page(),'Rebuild docs/index.html before packing.')
    links=0
    for f in ROOT.rglob('*.md'):
        if '.git' in f.parts:
            continue
        s=read(f)
        for home,anchor in re.findall(r'\]\(([^)#\n]*)(?:#([^)\n]*))?\)',s):
            if home.startswith(('https://','http://','mailto:')):
                continue
            p=(f.parent / unquote(home)).resolve() if home else f
            require(p.is_relative_to(ROOT) and p.exists(), f'Broken link in {f.name}: {home}')
            if anchor:
                require('name="'+anchor+'"' in read(p) or 'id="'+anchor+'"' in read(p),f'{p} #{anchor}')
            links+=1
    print(f'Offline kit matches source. Checked {links} local references.')

def git(*args):
    return subprocess.check_output(['git','-C',str(ROOT),*args])

def pack(destination):
    require(not destination.resolve().is_relative_to(ROOT),'Choose an output folder outside the repo.')
    require(not git('status','--porcelain','--untracked-files=all').strip(),'Commit reviewed changes before packaging.')
    manifest=git('ls-tree','-r','--name-only','-z','HEAD').decode().rstrip('\0').split('\0')
    entries={}
    for name in manifest:
        file=ROOT/name
        require(not file.is_symlink() and file.is_file() and not file.name.startswith('.env'),name)
        raw=git('show','HEAD:'+name)
        require(raw==file.read_bytes(),f'Working copy differs: {name}')
        entries[name]=raw
    artifacts={'TorchShift-'+VERSION+'.zip':archive([('torchshift/'+k,v) for k,v in entries.items()]),
               'TorchShift-Offline.html':entries['docs/index.html']}
    for lang in LANGS.values():
        pack_files=[(lang+'/'+p.name,entries[lang+'/'+p.name]) for p in guide_files(lang)]
        artifacts['TorchShift-Protocol-'+lang+'-'+VERSION+'.zip']=archive(pack_files)
    destination.mkdir(parents=True,exist_ok=True)
    lines=[]
    for fname,buf in sorted(artifacts.items()):
        if fname.endswith('.zip'):
            with zipfile.ZipFile(io.BytesIO(buf)) as test:
                require(test.testzip() is None,fname)
        (destination/fname).write_bytes(buf)
        lines.append(hashlib.sha256(buf).hexdigest()+'  '+fname)
    (destination/'SHA256SUMS.txt').write_bytes(('\n'.join(lines)+'\n').encode())
    print('Release', VERSION,git('rev-parse','--short','HEAD').decode().strip(),len(entries),'files')

if __name__ == '__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--build',action='store_true',help='Regenerate the offline HTML.')
    parser.add_argument('--pack',type=Path,help='Export the reviewed local Git commit to a separate directory.')
    args=parser.parse_args()
    if args.build:
        HTML.parent.mkdir(exist_ok=True)
        HTML.write_bytes(page())
    check()
    if args.pack:
        pack(args.pack)
