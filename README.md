# 黑石笔记

一个关于工程实践、记忆系统与自动化工具的独立技术笔记。只写亲手验证过的经验，把过程与结论留在纸面。

线上地址：<https://black-s-yll.github.io/>

## 技术栈

- Astro 7 + AstroPaper 7 的工程笔记视觉与页面层
- Markdown / MDX 静态渲染，构建时生成目录、RSS 与站内搜索索引
- Pagefind 本地全文搜索
- GitHub Actions 自动构建并部署到 GitHub Pages

## 目录

```text
src/
  content/posts/       文章，Markdown 源文件
  content/pages/       首页与关于页文案
  components/          品牌标记、导航、文章卡片、页脚、统计面板等
  layouts/             页面骨架、元信息、浅深色主题
  pages/               首页、文章、归档、标签、搜索、RSS、404
  styles/global.css    纸面网格、排版、代码块、表格与响应式样式
public/                站点图标、社交分享图等静态资产
docs/                  项目交接与历史视觉源文件
```

## 本地开发

需要 Node.js 22.23.4 或更新版本，以及 pnpm 11。

```bash
pnpm install --frozen-lockfile
pnpm run dev
pnpm run build
```

`pnpm run build` 依次执行 Astro 类型检查、静态页面构建、Pagefind 索引和索引资产复制，产物在 `dist/`。

## 写一篇文章

在 `src/content/posts/` 新增 `.md` 文件，文件名就是文章路径 `/posts/<文件名>/`。原生 frontmatter：

```yaml
---
title: "标题"
pubDatetime: 2026-12-24T00:30:00+08:00
category: "记忆库"
description: "摘要"
tags: ["记忆库", "工程实践"]
# 可选：featured、displayTitle、readingTime、draft
---
```

内容集合也兼容每日发布通道的格式：`published: YYYY-MM-DD`、`description`、`tags: []`、`category`、`draft: false`。两种格式都会在构建时生成到相同的文章路径。`displayTitle` 可用换行控制长标题的版面节奏。

## 设计

浅色是带细网格的冷白工程纸，深色是墨蓝底色；强调色只保留工程蓝与青绿。首页左侧陈述，右侧是从真实实验数据生成的只读 Markdown 快照。正文使用舒展的无衬线排版，标题、表格和代码块全部来自 Markdown。

## 致谢与许可

主题骨架来自 [AstroPaper](https://github.com/satnaing/astro-paper)，遵循 MIT License，原始版权声明保留在 [LICENSE](LICENSE)。黑石笔记的页面结构、视觉样式、统计面板、图标、分享图与内容是本站自有实现。
