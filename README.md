# 产品介绍站

Sparkle Future 的产品目录：一个静态站点，按「应用 / 网站」分类展示产品，样式参照应用商店的浅色版式（紫色 + 白色）。

## 技术栈

- React 18 + TypeScript
- Ant Design 5（浅色主题 + 紫色 token，见 `src/theme.ts`）
- Vite 6，`base: './'`，构建产物可直接静态托管
- hash 路由（`#/`、`#/p/:slug`），不依赖服务端 rewrite

## 命令

```bash
npm install
npm run dev       # 本地开发
npm run build     # 类型检查 + 产出 dist/
npm run preview   # 预览 dist/
```

## 目录

```
src/
├── main.tsx                # ConfigProvider（主题 + zh_CN）与 HashRouter
├── App.tsx                 # 布局与路由表
├── theme.ts                # Ant Design token（紫色主题）
├── data/products.ts        # 产品数据（唯一内容源）
├── pages/
│   ├── HomePage.tsx        # 首页：分类筛选 + 搜索 + 产品列表
│   └── ProductPage.tsx     # 详情页：商店式头部、截图、简介、更新、功能、应用信息、隐私
├── components/
│   ├── SiteHeader.tsx
│   ├── SiteFooter.tsx
│   ├── ProductRow.tsx      # 列表条目
│   └── StoreButtons.tsx    # App Store / Google Play / 网站入口
└── styles/global.css       # 站点样式（覆盖 antd 默认观感）
public/assets/              # 图标与截图（构建原样拷贝）
```

## 新增一个产品

1. `public/assets/` 放图标（512×512）与截图（竖图，建议 900×1900）。
2. 在 `index.html` 里为新增图片补 `<link rel="preload" as="image" href="./assets/xxx.png">`，打包发布时据此收集资源。
3. 在 `src/data/products.ts` 追加一项：
   - `category`：`app` 或 `web`
   - `platforms`：`['android']`、`['ios']`、`['android','ios']` 或 `['web']`，决定显示哪些商店按钮
   - `links`：填了 URL 就是可点击的下载/访问按钮，没填则显示「即将上架」
   - `upcoming`：记录已规划但尚未上线的平台
   - 其余字段（版本、大小、语言、更新说明、功能、隐私）按详情页展示填写
4. 首页列表、分类筛选、搜索会自动包含新产品。

## 说明

- 目前只有 NielloPlayer（Android，Google Play 准备上架），`links` 为空所以按钮为禁用态；拿到商店链接后填 `links.android` 即可。
- 网站分类暂无产品，切换到「网站」会显示空状态。
- 版本、包体等信息来自 NielloPlayer `doc/release-1.0.1.md`，发版后同步修改 `products.ts`。
