# Aitemly Docs

Aitemly 的静态官网与公开探索档案，基于 [VitePress](https://vitepress.dev/) 构建，部署于 [docs.aitemly.com](https://docs.aitemly.com)。站点记录 Aitemly 的长期愿景、彼此独立的项目，以及产品和技术探索过程。

Aitemly 目前仍在规划中；IMS 是“PoC · 进行中”的独立项目，不是 Aitemly 的 MVP 或正式版本。

## 本地开发

```bash
pnpm install
pnpm run docs:dev
```

访问 http://localhost:5173 预览。

## 测试、构建与预览

```bash
pnpm run docs:verify  # 完整验证：测试、构建与静态产物检查
pnpm run docs:test    # 构建站点并运行 Node.js 内置测试
pnpm run docs:build   # 构建静态站点到 docs/.vitepress/dist
pnpm run docs:preview # 本地预览构建结果
```

测试使用 Node 24 内置测试模块，不需要额外测试依赖。

## 目录结构

- `docs/` — VitePress 站点源码（配置、Markdown 与静态资源）
- `docs/about/` — Aitemly 的长期愿景、探索假设与推进原则
- `docs/projects/` — 独立项目总览与各项目的公开档案
- `docs/projects/ims/` — IMS 项目概览、架构与验证边界
- `docs/blog/` — 探索日志及文章数据
- `docs/design/`、`docs/guide/`、`docs/roadmap/` — 旧栏目地址的静态兼容页，不在主导航展示
- `tests/` — 针对真实静态产物和列表行为的 Node.js 测试

## 添加内容

- 新增项目：在 `docs/projects/<project>/` 创建平级目录，并在 `docs/projects/index.md` 与项目侧边栏中添加入口。说明项目的独立价值、阶段、活动状态和当前边界。
- 新增日志：在 `docs/blog/` 添加 Markdown 文件，并填写 `title`、`date`、`description` 和可选 `tags`。列表会按日期自动排序。
- 项目公开内容是可以独立维护的快照，不在构建时读取或同步其他仓库。

## 部署

推送至 `main` 分支后，由 GitHub Actions 自动构建并部署到 GitHub Pages，自定义域名为 **docs.aitemly.com**。
