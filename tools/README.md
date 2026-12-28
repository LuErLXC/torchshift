# Offline kit · 离线工具

Run these commands from the repository root with Python 3.10+ and Git. The build uses the Python standard library.

在仓库根目录运行以下命令。需要 Python 3.10 或更高版本和 Git，无需额外安装 Python 包。

| Command · 命令 | Result · 用途 |
|---|---|
| `python tools/release.py --build` | Generate `docs/index.html` from the guides, prompts, exercises, images and `tools/ui/`. 根据指南、提示词、练习、插图和页面源码生成离线页。 |
| `python tools/release.py` | Check the generated page and local links. 检查离线页与源文件是否一致，核对本地链接。 |
| `python tools/release.py --pack ../dist` | Export a bilingual ZIP, two language packs, the offline page and SHA-256 checksums. 导出双语完整包、两个单语包、离线页和校验清单。 |

The build reads fenced `text` blocks in document order. Packing uses the current Git commit and requires a clean working tree. Output goes outside the repository and replaces files with matching names.

构建脚本按文档顺序读取标记为 `text` 的代码块。打包时工作区须与当前提交一致。输出目录须在仓库外，同名文件会被覆盖。
