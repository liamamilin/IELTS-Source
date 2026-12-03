# IELTS Source · 雅思练习室

一个静态学习网站，收录 2026 年 7 月 1 日至 12 月 3 日的代表性雅思考生回忆题。可按月份、主题和题型筛选，使用计时器、草稿、收藏与练习记录，并对照原创英文范例。每道题都标有出处和日期口径。部分 A 类 Task 1 使用根据回忆主题独立设计的练习图表。

## 本地运行

在项目根目录运行 `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist`，然后打开 [本机预览](http://127.0.0.1:4173/)。项目无需安装依赖或构建。

- `dist/speaking.js`、`dist/writing.js` 和 `dist/recalls-expanded.js` 存放有日期依据的练习题、题源、提纲与原创答案。`dist/speaking-season.js` 存放按换题季收录的口语题。
- 题库按月筛选可追溯的公开记录。具体月份未核实的季题可以单独浏览，重复报告只占一个题目。
- `dist/app.js` 实现题库、练习页和笔记库。草稿和进度保存在当前浏览器。
- `scripts/import-notes.py` 将本机 Obsidian 笔记生成可搜索的分类资料库。

## 私密笔记版

`site-private/` 存放所有者私密版的文件，在 Git 中已忽略。要从本仓库重建个人预览，在项目根目录运行下列命令，并把示例路径替换成实际 Obsidian 库路径。

```sh
mkdir -p site-private/dist
cp dist/* site-private/dist/
python3 scripts/import-notes.py "/path/to/Obsidian/vault" site-private/dist/notes.json
printf '%s\n' 'window.IELTSEdition = { privateNotes: true };' > site-private/dist/edition.js
python3 -m http.server 4173 --bind 127.0.0.1 --directory site-private/dist
```

导入脚本读取笔记路径和正文，从跨主题笔记里提取相关段落，去除内容完全重复的笔记并保留已收录笔记所引用的本地附件。仅在云端的 iCloud 文件会被列为待下载。下载完成后可重新运行脚本补齐。原始笔记由 Obsidian 继续管理。
