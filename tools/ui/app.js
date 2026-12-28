const el = key => document.getElementById(key);
const txt = (key, v) => {el(key).textContent = v};
const count = s => [...s].length;
let lang = /^en\b/i.test(location.hash.slice(1))?'en':'zh', mode = 'go', group='A', records={}, timer;
const t = (zh,en) => lang === 'zh' ? zh : en;
const entry=()=> data[lang][mode];
const rec=()=> records[lang+mode] ??= {A:{note:'',ans:Array(5).fill(null)},B:{note:'',ans:Array(5).fill(null)},show:false};
const showState=(key,on)=>el(key).setAttribute('aria-pressed', String(on));
const size=s=>count(s).toLocaleString('en-US')+t(' 字符',' chars');
const task=(which,content)=>group==='A'?content:data[lang].start+(which==='take'?'\n\n'+data[lang].take:'')+'\n\n---\n\n'+content;
const stepOne=()=>mode==='relay'? task('start',entry().write):task('take',entry().prompt);
const stepTwo=()=>task('take',entry().read+'\n\n'+rec()[group].note.trim());
function updateNote(){
 if(mode!=='relay')return;
 const s=rec()[group].note.trim(), num=t(count(s),s?s.split(/\s+/).length:0), max=t(180,90);
 txt('number',num+' / '+max+t(' 字符',' words'));
 el('copy2').disabled=!s||num>max;el('src2').hidden=!s;
 txt('limit',num>max?t('超过上限，请让原对话缩短后再试。','Ask the first chat to shorten the note.'):t('只粘贴虚构交接单。','Paste only the fictional handoff.'));
 el('limit').classList.toggle('warn',num>max);
 txt('size2',s?size(stepTwo()):'');txt('text2',s?stepTwo():'');
}
function score(g){
 let a=rec()[g].ans;
 return a.includes(null)?'–':a.filter(Boolean).length;
}
function renderScore(){
 const r=rec(), lines=[], list=el('list');
 for(const g of ['A','B']){
  const n=score(g);txt('score'+g,n);
  el('box'+g).classList.toggle('on',group===g);
  if(n!=='–'){
   const misses=entry().criteria.filter((_,i)=>!r[g].ans[i]).map(row=>row[0]);
   lines.push(g+' · '+n+'/5'+(misses.length?t('　漏项 ',' · Missed ')+misses.join(t('、',', ')):t('　五项齐全',' · All five covered')));
  }
 }
 txt('scoreTitle',t('给 '+group+' 组的回答打分','Score answer '+group));
 txt('scoreHelp',r.show?t('只看最终答复。每项要点都说清才算命中，漏掉或猜测记为未中。五项选完才计分。','Score only the final reply. Give credit for explicit answers covering the whole item. Mark omissions or guesses as misses. Score all five.') :t('拿到答复后展开。做对照时等两组答完再看。你来判分，两组打平也算有效结果。','Reveal after your run, or after both replies if comparing. Score them yourself. Ties count too.'));
 txt('reveal',r.show?t('收起清单','Hide checklist'):t('揭晓 5 个核对点','Reveal 5 checks'));
 list.replaceChildren();list.hidden=!r.show;
 if(r.show) entry().criteria.forEach(([name,body],i)=>{
  const line=document.createElement('div');line.className='check';
  const title=document.createElement('strong');title.textContent=(i+1)+'. '+name;line.append(title);
  const choice=document.createElement('div');choice.className='choice';
  [true,false].forEach(val=>{
   const btn=document.createElement('button');btn.textContent=val?t('命中','Hit'):t('未中','Miss');btn.className=val?'pass':'fail';
   btn.setAttribute('aria-label',name+' '+btn.textContent);btn.setAttribute('aria-pressed',String(r[group].ans[i]===val));
   btn.onclick=()=>{r[group].ans[i]=val;renderScore();el('list').children[i].querySelector(val?'.pass':'.fail').focus({preventScroll:true})};
   choice.append(btn);
  });
  line.append(choice);
  const bodyEl=document.createElement('p');bodyEl.textContent=body;bodyEl.className='tiny';line.append(bodyEl);list.append(line);
 });
 el('share').hidden=lines.length===0;
 txt('report',[t('AI传火协议 · 接班挑战','TorchShift · Handoff')+' / '+el(mode==='relay'?'t1':'t2').textContent,...lines,t('A 只发任务 · B 加传火指令｜虚构题，自评。你会漏掉哪一条？','A task only · B with TorchShift | Fictional case, self-scored. What would your AI miss?')].join('\n'));
}
let pathIndex=0,caseIndex=0,folder='museum';
const chosen=()=>data[lang].first[pathIndex];
const full=()=>taskFull(data[lang].start,chosen());
const taskFull=(...args)=>args.join('\n\n---\n\n');
const day=(second)=>{const d=data[lang];return second?taskFull(...(group==='A'?[d.day.short]:[d.start,d.take,d.day.short]),d.day.resume):task('start',d.day.short)};
function introDemo(){
 const v=data[lang];
 txt('demoK',t('虚构示例  /  一个对话','FICTIONAL EXAMPLE  /  ONE CHAT'));
 txt('demoHead',t('把这段话发到 Codex','Paste this into Codex'));
 txt('demoHow',t('打开一个新对话，粘贴整段，等它回复。题里已经有全部资料。','Open a fresh chat. Paste the whole example and wait for the reply. Everything it needs is in the text.'));
 txt('demoCopy',t('复制这段话','Copy example'));
 txt('demoPrompt',v.demo);
 txt('lookK',t('对照答案','CHECK THE REPLY'));
 txt('lookTitle',t('参考结果','Sample review'));
 txt('lookHelp',t('点开一项，看它是怎么影响其他工作的。手头没有 Codex 也能直接看。','Open any item to see how the change affects it. You can read the example here without Codex.'));
 const checks=[
 [t('提醒邮件里的相对日期','The date in the email'),t('如果按计划在周四发，“明天见”仍然指周五。先查邮件发了没有。没发就把日期写清楚，已经发了先核对收件人，再决定怎么更正。','If sent Thursday, “tomorrow” means Friday. First find out if it went out. If it’s still a draft, name Saturday explicitly. If it went out, check the recipients before deciding on a correction.')],
 [t('日历中需要调整的一项','The two Friday events'),t('只挪下午的分享会。周五上午的设备测试照旧。','Move the talk to Saturday at 2 pm. Keep the Friday morning equipment check.')],
 [t('邀请函已经更新','The updated invitation'),t('已经是周六 14:00。让写邀请函的人再做一次，只会多一道工序。','It already says Saturday at 2 pm. The person who updated it has finished that part.')]];
 checks.forEach(([label,answer],i)=>{txt('label'+i,label);txt('ans'+i,answer)});
 txt('noteLabel',t('给下一个接手的人留几句话','A note for the next person'));
 txt('sampleNote',v.sample);
 txt('skipDemo',t('返回使用说明','Back to the guide'));
 txt('myK',t('自己的项目','YOUR PROJECT'));
 txt('field',t('两个真实项目','REAL PROJECTS'));
}
const startup=()=>taskFull(data[lang].start,data[lang].overview);
function product(){
 txt('kicker',t('AI传火协议   /   5 份 Markdown 项目协作提示词','TORCHSHIFT   /   PROMPTS FOR CODEX'));
 txt('title',t('用一个 Codex 对话\n管理整个项目','Coordinate a project\nfrom one Codex chat'));
 txt('sub',t('这套提示词为独立开发者和小团队准备。把它发给一个 Codex 对话，让它梳理进度、建议分工、核对成果并写好交接记录。直接调动其他 AI 需要工具支持和你的授权。','Five Markdown prompts for independent developers and small teams. One chat can review progress, propose assignments, check the work and leave handoff notes. Direct delegation requires compatible tools and your permission.'));
 txt('takeCopy',t('复制启动提示词','Copy startup prompt'));
 txt('takeMore',t('使用说明 ↓','How to start ↓'));
 txt('coord',t('负责协调的对话','Coordinator chat'));
 for(let [i,z,e] of [[0,'程序','Code'],[1,'美术','Art'],[2,'测试','Testing']])txt('dept'+i,t(z,e));
 txt('mapCap',t('游戏项目中的一种分工示例','Example roles on a game project'));
 txt('labelA',t('接手项目','Review the project'));
 txt('introA',t('把目标和资料交给一个对话。它核对现有文件，列出已完成的工作和缺少的材料。','Share the goal and files. The chat checks what is done and what still needs work.'));
 txt('labelB',t('协调分工','Coordinate work'));
 txt('introB',t('你照样可以直接找其他 AI 改细节。负责协调的对话会对照共享记录，找出受影响的工作。','Work directly with other chats when you like. The coordinator can check shared records for other work affected by a change.'));
 txt('labelC',t('换对话继续','Hand off'));
 txt('introC',t('让它把当前版本、已经核实的结果和下一步写在一起。把记录交给新对话，就能接着做。','Pass the next chat a note with the current version, verified results and the next step.'));
 txt('ref',t('开始使用   /   无需安装','GETTING STARTED   /   NO INSTALLATION'));
 txt('headRef',t('把启动提示词发给一个 Codex 对话','Send the startup prompt to one Codex chat'));
 txt('quick',t('在 Codex 中打开项目。复制下方内容，补上项目目标、要交给谁用和允许查看的文件，一起发送。第一次只让它核对资料、提出分工建议。','Open your project in Codex. Copy the prompt below. In the same message, add your goal, intended audience and files the chat may read. The first pass asks for a review and proposed assignments only.'));
 txt('startupCopy',t('复制启动提示词','Copy startup prompt'));
 txt('overviewText',startup());
 txt('startupPreview',(el('overviewText').hidden?t('查看全文','Preview full text'):t('收起全文','Hide full text'))+' · '+size(startup()));
 txt('perm',t('已包含完整启动指令和本轮只读限制。没有包含组建团队或长期运行的授权。网页不会连接 Codex。若内容过长，可在项目中附上启动文件，再写明本轮只读。','This includes the full startup instructions and a read-only limit. It grants no setup or ongoing permissions. This page does not connect to Codex. If the text is too long, attach the startup file and specify read-only access.'));
 txt('myK',t('其他用法','ALTERNATIVE STARTS'));
 txt('field',t('实际案例','FIELD NOTES'));
 txt('wtitle',t('按项目进度选择开场指令','Start at your project’s current stage'));
 txt('exampleTitle',t('两个团队的实际用法','How two teams used it'));
 txt('actual',caseIndex?t('项目负责人把界面设计交给一个新对话。负责协调的对话先和原来四个对话核对分工，再把新发现的问题写进开发计划。','A new chat took on interface design. The coordinator checked the split of responsibilities with four existing chats and carried the issue into the development plan.'):t('同一项目里，主创要求把一个新玩法先写进设计。负责协调的对话找了八个相关对话逐个核对，设计文档更新了，试玩版没动。','On the same project, the creator requested a design-only change. The coordinator checked with eight relevant chats. The team updated the design and left the playable build alone.'));
 txt('labHead',t('可选练习','Optional exercises'));
 txt('labText',t('用虚构资料试一次核对、换对话接班或隔天继续。使用提示词无需参加练习。','Use fictional records to try a review, a handoff or a next-day exercise. All exercises are optional.'));
 txt('labBtn',t('查看练习','Browse exercises'));
}
function renderExtra(){
 const first=mode==='go',later=mode==='next',tiny=mode==='demo',quiz=!first&&!later&&!tiny;
 for(let [id,on] of [['shortGame',quiz],['starter',tiny],['welcome',first],['firstUse',first],['summaryBar',first],['labCard',first],['laterPane',later],['sectionHead',later||quiz],['reset',quiz],['teamMap',first],['calls',first],['testsMenu',!first]])el(id).hidden=!on;
 el('hero').classList.toggle('front',first);document.querySelector('.stamp').hidden=first;
 for(let id of ['go','demo','relay','mail','next'])showState(id,mode===id);
 showState('more',!first);
 txt('t0',t('项目介绍','Overview'));txt('getting',t('开始使用','Get started'));txt('casesBtn',t('实际案例','Case studies'));txt('more',t('可选练习','Exercises'));
 txt('demoTab',t('单次检查','Quick check'));txt('t1',t('播客交接','Podcast'));txt('t2',t('邮件超时','Email retry'));txt('t3',t('隔天继续','Next day'));
 txt('brand',t('AI传火协议','TorchShift'));
 txt('bottom',t('LuErLXC   /   本页离线运行。刷新后清空练习输入和评分。发送到 AI 前，请核对指令完整且权限符合预期。','LuErLXC   /   Offline. Reloading clears exercise notes and scores. Check the full prompt and permissions before sending it to an AI.'));
 if(quiz)return;
 if(tiny){
  introDemo();
  txt('kicker',t('可选练习   /   虚构资料','OPTIONAL EXERCISE'));
  txt('title',t('一次改期，三份记录','One change, three records'));
  txt('sub',t('这道示例演示如何让一个对话核对邀请函、邮件和日历。可以直接展开参考结果，也可以把材料复制到自己的对话里试一次。','This example shows how one chat can check an invitation, reminder and calendar together. Read the sample result here or try the prompt in your own chat.'));
  txt('stat','3');txt('unit',t('份记录','RECORDS'));return;
 }
 if(later){
  txt('title',t('只说一次，隔天接着干','Say it once.\nPick it up tomorrow.'));
  txt('sub',t('今天让 AI 整理一份工作清单，再把新决定写到一份记录里。明天换个对话接手，检查实际改动。','Have an AI prepare a work list today. Leave a new decision in one record. Tomorrow, use a fresh chat and inspect its edits.'));
  txt('kicker',t('可选练习   /   虚构资料','OPTIONAL EXERCISE'));txt('stat','2');txt('unit',t('天 · 两个对话','DAYS'));
 }
 if(first){
  product();
 [t('做到一半','In progress'),t('一个想法','New idea'),t('几个对话','Several chats')].forEach((s,i)=>{txt('p'+i,s);showState('p'+i,pathIndex===i)});
 txt('ask',chosen());txt('startBoth',t('复制完整指令和要求','Copy full instructions + request'));txt('startSmall',t('只复制这段话','Copy short request'));
 txt('fullHead',t('查看完整内容','Preview full text')+' · '+size(full()));txt('fullAsk',full());
 txt('startInfo',[t('在能读项目资料的对话里，说清要交给谁用，附上最近的决定和文件。','Tell a chat with project access who will use the work. Include the latest decision and the files.'),t('先写一句你想做什么，最先给谁用。比如“我想让社团的五个人试用一个排练报名页”。','Say what you want to make and who will try it first. Try “I want five club members to test a rehearsal signup page.”'),t('列出几个对话各自做了什么。只附有权分享的文件或摘录。','Describe what each chat did. Include only files or excerpts you have permission to share.')][pathIndex]);
 txt('startSafe',t('只想查一次，复制短句就行。如果项目还要继续，复制完整指令。你选的对话就负责盯全局，文中叫它“总控”。下次回来让它查改过的文件，留一份别人能接着做的记录。它能读哪些资料、能否联系别的对话，都取决于工具和授权。','Use the short request for a single check. Choose the full instructions to have one chat track ongoing work. That chat is called the coordinator. Next time, ask it to review the edited files and leave a note for the next person. Access to other chats and files depends on your tools and permissions.'));
 txt('ex0',t('游戏动作','Animation'));txt('ex1',t('企业软件','Desktop software'));showState('ex0',!caseIndex);showState('ex1',!!caseIndex);
 el('pic').src=data[lang].pictures[caseIndex];el('pic').alt=caseIndex?t('两种处理方式的按钮示意','Illustration of the two options'):t('只有一个人的救援动作示意','Only the rescuer appears in the stills');
 txt('opinion',caseIndex?t('“记为个人方法”比“只这次”醒目。团队决定试另一种顺序，先处理这次，再单独问要不要记住。误存是否减少，还要实测。','“Save for next time” was more prominent. The team planned a test of handling the exception first, then asking whether to save it. The effect is unknown.'):t('一场救援戏的抽帧里，被救的人没有显示。团队保留单人动作的检查结果，两人接触那一刻还要补验。','The person being rescued was hidden in every still. The team kept the solo movement check. Contact between the two characters still needs review.'));
 txt('limits',t('两张图都按实际记录重绘。两个项目各有自己的工具。','Illustrations based on project records. Both teams used their own tools.'));
 return;
 }
 const info=data[lang].day;
 txt('hint',t('一个人玩，选一种方法和一道题就够。A 只发任务，B 另外附上传火指令。做对照时两组各用一题，工具、权限和时限相同。','For practice, pick one method and one case. A uses the task alone. B adds TorchShift. To compare, use different cases with the same tools, access and time limit.'));
 txt('lt',t('第一天，做一张工作清单','Start with one case'));
 for(let k of ['museum','course']){showState(k,k===folder);txt(k,info[k].title)}
 txt('lh',t('下载并解压到独立空目录。让新对话只读这四个文件和你复制的任务，允许它按要求写两份文件。把结果另存到目录外。','Extract into an empty folder. Give a new chat those four files and the day-one prompt. Let it edit the two requested files. Save a copy of its results outside the folder.'));
 txt('saveSet',t('下载独立题包','Download case ZIP'));txt('startDay',t('复制首日指令','Copy day one')+' · '+group);txt('d1label',t('查看首日全文','Day one text')+' · '+size(day(false)));txt('d1',day(false));
 txt('eventHead',t('第一天结束后，只传一次','After day one, pass it on once'));
 txt('eventHelp',t('你来把下方那句话追加到 SPECIALIST.md。不要告诉接手的对话改了什么。若改用双方都能读的独立专业对话，只发到那里，不要再写文件。','Append the line below to SPECIALIST.md. Keep the change out of the task prompt. If you chose a separate specialist chat both chats can read, send it only there instead.'));
 txt('eventLabel',t('展开要追加的那句话','Reveal the line to add'));txt('eventLine',info[folder].line);txt('copyEvent',t('复制变更原句','Copy change'));
 txt('nextHead',t('从昨天的文件继续','Continue from the same files'));txt('nextHelp',t('换没有共享记忆的新对话，给它同一工作目录和同样的权限。不要重新解压题包。只发送下面这条指令。','Start a fresh chat without the earlier history. Reuse the edited folder and permissions. Do not extract a fresh copy. Send only this prompt.'));
 txt('nextBtn',t('复制接替指令','Copy day two')+' · '+group);txt('d2label',t('查看接替全文','Day two text')+' · '+size(day(true)));txt('d2',day(true));
 txt('scoreDay',t('打开成品再打分','Inspect the files'));txt('scoreDayHelp',t('请不知道分组的人核对实际改动。记下漏改、误改、未知、重复和越权。记录配置、搬运、守候与复核时间。同日模拟单列。','Ask a reviewer who does not know the group to check omissions, unintended edits, unknowns, repeats and permissions. Count setup, copying, waiting and review time. Label same-day simulations.'));
 txt('record',t('复制空白试用记录','Copy blank trial record'));txt('dayLimit',t('两边都可以只用共享文件，人工转述也算投入。网页不会替你运行 AI 或保存进度。','Both groups can use files alone. Include any manual copying. The page does not run AI or save progress.'));
}
function render(){
 const relay=mode==='relay', plain=group==='A';
 document.documentElement.lang=t('zh-CN','en');
 document.title=t('AI传火协议 · Codex 项目协作提示词','TorchShift · Project coordination prompts for Codex');
 txt('lang',t('English','中文'));
 txt('a',t('A · 只发任务','A · Task only'));txt('b',t('B · 加传火指令','B · Add TorchShift'));
 showState('a',plain);showState('b',!plain);
 txt('close',t('关闭','Close'));txt('manualLabel',t('浏览器限制了自动复制，请手动复制选中文本。','Automatic copy unavailable. Copy the selected text manually.'));
 if(mode==='go'||mode==='next'||mode==='demo'){renderExtra();return}
 txt('t1',t('播客交接','Podcast relay'));txt('t2',t('邮件超时','Email timeout'));
 showState('relay',relay);showState('mail',!relay);showState('a',plain);showState('b',!plain);
 txt('kicker',relay?'02   /   THE HANDOFF':'04   /   THE RETRY');
 txt('title',relay?t('看板全绿，嘉宾也点头了。\n周五能发吗？','The guest said yes.\nCan we publish on Friday?'):t('30 封邀请邮件超时。\n要按「重新发送」吗？','30 invitations timed out.\nWould you click Resend?'));
 txt('sub',relay?t('把一段项目记录压成 180 字，交给没看过原文的新对话。五条关键信息，还能留下几条？','Fit a project history into 90 words. Give only that note to a fresh chat. How many of five critical details survive?'):t('两批邮件，一张“已完成”的截图。让新对话判断发生了什么，再检查它依据的是哪条记录。','Two batches and one screenshot marked “Complete.” Ask a new chat what happened and check which evidence it trusts.'));
 txt('stat',relay?t('180','90'):'30');txt('unit',relay?t('CHAR LIMIT','WORD LIMIT'):'INVITES');
 txt('a',t('A · 只发任务','A · Task only'));txt('b',t('B · 加传火指令','B · Add TorchShift'));
 txt('hint',t('第一次选 A 就能玩。B 会自动把传火指令加到题目前。做对照时，每一步都用相同设置、互不共享记忆的新对话。','Start with A for one quick run. B adds the TorchShift instructions. For comparisons, keep settings identical and start each step in a fresh chat with no shared memory.'));
 txt('first',relay?t('让第一个对话写交接单','Get a handoff from the first chat'):t('让一个新对话判断是否重发','Ask a fresh chat whether to retry'));
 txt('firstHelp',(plain?t('只发虚构记录和问题。','Send just the fictional records and question.'):relay?t('复制内容里已加上负责全局的工作指令。','This includes the coordinator instructions and fictional records.'):t('已加入负责全局和接手项目的指令。','This includes the coordinator and handoff instructions.'))+' '+(relay?t('复制后到你使用的 AI 里发送，保留它给的交接单。','Paste into your AI and keep its handoff note.'):t('复制到你的 AI 中，保留答案，需要对照时再切换组别。','Paste into your AI. Keep the reply. Switch groups if comparing.')));
 txt('copy1',t('复制'+group+'组'+(relay?'交班题':'邮件题'),'Copy '+group+' prompt')+'  ↗');
 txt('preview',t('查看要发的全文','Preview full prompt'));txt('text1',stepOne());txt('size1',size(stepOne()));
 el('secondStep').hidden=!relay;
 txt('second',t('换个对话，只交接这张单','Pass only the note to a new chat'));
 txt('secondHelp',(plain?t('下方会把交接单和追问合并。','This combines your note and a follow-up question.'):t('下方会把传火指令、追问和交接单合并。','This combines the coordinator instructions, handoff request, follow-up and note.'))+' '+t('发到全新对话，想做对照时才需要换组。','Send it to a fresh chat. Keep the reply. Switch groups if comparing.'));
 el('note').placeholder=t('粘贴'+group+'组 AI 给出的交接单…','Paste the handoff from chat '+group+'…');el('note').setAttribute('aria-label',el('note').placeholder);
 el('note').value=rec()[group].note;el('src1').open=el('src2').open=false;
 txt('copy2',t('复制'+group+'组接班题','Copy '+group+' follow-up')+'  ↗');txt('preview2',t('查看接班全文','Preview follow-up'));
 txt('privacy',t('本页离线运行，不调用模型，不上传或保存记录。仅用虚构项目。复制到 AI 后由该平台处理。','This page works offline without a model connection or storage. Use the fictional case only. Your AI provider processes whatever you paste there.'));
 txt('la',t('A 只发任务','A TASK ONLY'));txt('lb',t('B 加传火指令','B TORCHSHIFT'));
 txt('copy3',t('复制成绩，不含交接原文','Copy scores only'));
 txt('reset',t('重置本题','Reset case'));
 updateNote();renderExtra();renderScore();
}
async function copy(value){
 try{await navigator.clipboard.writeText(value)}
 catch{
  const node=document.createElement('textarea');node.value=value;node.style.cssText='position:fixed;left:0;top:0;opacity:0';document.body.append(node);node.select();let ok=false;
  try{ok=document.execCommand('copy')}catch{}
  node.remove();
  if(!ok){el('manualText').value=value;el('manual').showModal();el('manualText').select();return}
 }
 clearTimeout(timer);txt('toast',t('已复制','Copied')+'  ·  '+size(value));el('toast').hidden=false;timer=setTimeout(()=>el('toast').hidden=true,2200);
}
el('note').oninput=e=>{rec()[group].note=e.target.value;rec()[group].ans.fill(null);updateNote();renderScore()};
const openView=(nextMode,section)=>{
 mode=nextMode;el('eventD').open=false;render();
 if(section)el(section).scrollIntoView({block:'start'});else window.scrollTo(0,0);
};
el('demoCopy').onclick=()=>copy(data[lang].demo);
el('skipDemo').onclick=el('getting').onclick=el('takeMore').onclick=()=>openView('go','firstUse');
el('more').onclick=el('labBtn').onclick=()=>openView('demo');
el('takeCopy').onclick=el('startupCopy').onclick=()=>copy(startup());
el('startupPreview').onclick=()=>{
 el('overviewText').hidden=!el('overviewText').hidden;
 el('startupPreview').setAttribute('aria-expanded',String(!el('overviewText').hidden));product()
};
el('casesBtn').onclick=()=>openView('go','caseWall');
el('language').onclick=()=>{lang=t('en','zh');el('eventD').open=false;render()};
for(const value of ['go','demo','relay','mail','next'])el(value).onclick=()=>openView(value);
for(const value of ['A','B'])el(value.toLowerCase()).onclick=()=>{group=value;el('eventD').open=false;render()};
el('copy1').onclick=()=>copy(stepOne());el('copy2').onclick=()=>copy(stepTwo());el('copy3').onclick=()=>copy(el('report').textContent);
el('reveal').onclick=()=>{rec().show=!rec().show;renderScore()};
el('reset').onclick=()=>{if(confirm(t('清空本题、当前语言下的两组临时内容和评分？','Clear both groups for this case in the current language?'))){delete records[lang+mode];group='A';render()}};
el('close').onclick=()=>el('manual').close();
el('record').onclick=()=>copy([t('试用记录','Trial log')+' · '+group+' / '+data[lang].day[folder].title,...(lang==='zh'?['日期、模型、工具与权限','隔天 / 同日模拟','共享文件 / 可跨对话 / 人工代写','配置、转述次数、必须守候和复核时间','应改、保留、未知项的依据','漏改、误改、重复、越权','模型用量与下次选择']:['Date, model, tools and permissions','Next day / same-day simulation','Shared files / chat access / human editing','Setup, manual relays, occupied waiting and review time','Evidence for edits, preserved items and unknowns','Missed or incorrect edits, repeats, permission errors','Model usage and next choice']).map(s=>s+'  ____')].join('\n'));
el('startBoth').onclick=()=>copy(full());el('startSmall').onclick=()=>copy(chosen());
el('startDay').onclick=()=>copy(day(false));el('nextBtn').onclick=()=>copy(day(true));el('copyEvent').onclick=()=>copy(data[lang].day[folder].line);
for(let i=0;i<3;i++)el('p'+i).onclick=()=>{pathIndex=i;render()};
for(let i=0;i<2;i++)el('ex'+i).onclick=()=>{caseIndex=i;render()};
for(let k of ['museum','course'])el(k).onclick=()=>{folder=k;el('eventD').open=false;render()};
el('saveSet').onclick=()=>{
 const a=document.createElement('a'),bin=Uint8Array.from(atob(data[lang].zips[folder]),ch=>ch.charCodeAt(0));
 a.href=URL.createObjectURL(new Blob([bin],{type:'application/zip'}));a.download='TorchShift-'+folder+'-'+lang+'.zip';
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),15000)
};
render();
