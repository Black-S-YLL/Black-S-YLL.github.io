# 浮石记

> 一块会漂浮的石头，记录折腾、工具和想明白的事。

磊总的个人博客，线上地址：<https://black-s-yll.github.io/>

「浮石记」的名字取自「浮石」与 Fuwari 的「轻轻飘起」：石头不一定只能沉在河底，给它一点风、一点云，它也能浮起来。

## 这个站点有什么

- **主题**：基于 [Astro](https://astro.build) 与 [Fuwari](https://github.com/saicaca/fuwari) 的个人博客，在 Fuwari 之上定制「深空浮石」科技皮肤：曜黑深蓝底、电光青强调色、细网格底纹与 HUD 取景框细节；全站简体中文，默认暗色，完整响应式布局。
- **原创视觉**：冰蓝字标主视觉、青紫发光晶体头像、Open Graph 分享图、整站数字晶体 favicon 与实际站点图标，全部为「浮石记」单独绘制。
- **首页 Hero**：2400×1350 定制主插画，宽屏分段校准裁切，保证 HUD 眉题、中文标题与标语不被导航栏遮挡；手机端完整展示标题、标语、晶体与透视网格。关于、归档、文章页使用无字装饰版主视觉，切换页面时自动更新。
- **文章**：使用 Markdown / MDX 写作，内置 Pagefind 全站搜索、RSS、Sitemap、标签与归档。
- **部署**：推送到 `main` 后由 GitHub Actions 自动构建并发布到 GitHub Pages。

## 本地开发

需要 Node.js 22+ 与 pnpm 9+。

```bash
pnpm install
pnpm dev       # 本地开发 http://localhost:4321
pnpm build     # 生成静态站点并建立 Pagefind 索引，输出到 dist/
pnpm preview   # 预览构建结果
pnpm new-post  # 新建文章
```

## 目录导览

- `src/config.ts`：站点信息、导航、个人资料、主视觉路径、固定主题色（色相 195）等。
- `src/content/posts/`：博客文章。
- `src/layouts/Layout.astro`：全站骨架、固定暗色主题脚本、主视觉与移动端 Hero 适配及 Swup 切页逻辑。
- `src/layouts/MainGridLayout.astro`：页面网格与主视觉容器。
- `src/styles/tech.css`：科技皮肤全部设计令牌、玻璃 HUD 卡片、导航、搜索、文章、归档、分页与页脚样式。
- `public/`：主视觉 `banner.jpg`、子页装饰图 `banner-plain.jpg`、分享图 `og-image.jpg` 与 `favicon/`。
- `src/assets/images/avatar.png`：站点头像。
- `.github/workflows/`：构建与 GitHub Pages 部署。

## 致谢

界面基于 [saicaca/fuwari](https://github.com/saicaca/fuwari)，遵循 [MIT License](LICENSE)。主题原有的多语言说明保留在 [`docs/`](docs/README.zh-CN.md)。
