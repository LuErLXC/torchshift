# Build the offline kit · 生成离线工具

Use Python 3.10 or newer and Git. No Python packages or web services are required. Run from the repository root.

```sh
python tools/release.py --build
python tools/release.py
```

Edit the home pages, the two guides, challenge Markdown files, case folders, illustrations or UI source first. The build reads them directly. Keep the home page request, the first-check exercise and its sample answer, the three starter blocks, the exercise prompts and the scoring table in their documented order. Review and commit the result, including `docs/index.html`. Inspect the complete file list before packing.

```sh
git ls-tree -r --name-only HEAD
python tools/release.py --pack ../release-v1.0.0
```

Packing requires a clean local checkout. It exports the tracked files from the current commit, two six-file protocol packs, a standalone HTML file and checksums. Choose an empty or dedicated destination. Existing artifacts of the same name there are replaced. No command publishes anything.

在仓库根目录运行。修改首页、说明、练习题、题包、插图或页面源码后，用第一条命令重建网页。首页只读要求、first-check 练习及参考留言、三段短指令、题面、评分项的顺序影响网页。第二条只检查网页和相对链接。核对所有待发布文件，提交包含网页的修改后，从干净的本地 Git 仓库打包。目标目录放在仓库外，使用空目录或专用目录，同名成品会被覆盖。脚本不会上传。
