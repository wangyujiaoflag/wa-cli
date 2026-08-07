# wa-app

由 [@wyj-fe/wa-cli](https://github.com/wangyujiaoflag/wa-cli) 生成的 web-admin 工程。

## 技术栈

Koa.js + Express.js + Node.js Http + Vue3 + Webpack5 + TypeScript

其他：Less + Element Plus + Pinia + Vue Router

> 环境要求：Node.js >= 20

## 快速开始

```bash
pnpm install        # 或 npm install / yarn（npm/yarn 平铺提升开箱即用；pnpm 自动生成 .npmrc）
pnpm dev            # 开发环境 Koa 服务（8080），TS 源码直接运行
pnpm dev:web        # 前端开发构建（9002，HMR）

# 生产环境
pnpm build          # 完整构建：编译业务侧到 dist/ + 前端生产构建
pnpm prod           # 启动生产服务（node dist/server.js）
```

> 业务侧编译产物统一收拢到 `dist/` 目录，与 TS 源码完全隔离。
> 生产环境（`_ENV=prod`）强制加载 `dist/` 下的编译产物，未执行 `pnpm build:node` 时启动会明确报错退出。

## 目录结构

```md
|—— app
  |—— controller / service / middleware / router / router-schema / extend
  |—— pages（dashboard / widgets）
  |—— middleware.ts
  |—— webpack.config.ts
  |—— public（静态资源）
|—— config（config.default.ts / config.dev.ts / config.prod.ts）
|—— model（领域模型，用户只需修改这里即可快速看到效果）
|—— types
|—— server.ts
|—— tsconfig.json / tsconfig.node.json
|—— eslint.config.mjs / .prettierrc.mjs / commitlint.config.js / .husky
```

## 工程基建

- git 提交规范：husky `pre-commit`（执行 `pnpm lint:check`）+ `commit-msg`（执行 commitlint）
- 代码检查：eslint（`pnpm lint` / `pnpm lint:check`）
- 代码格式化：prettier（`pnpm format`）

## CJS / ESM 混用说明

- 业务侧服务端文件（`app/controller`、`app/service`、`app/router`、`app/middleware`、`config`、`model`）既可用
  `module.exports`/`require`，也可用 `import`/`export`：编译由 `tsconfig.node.json`（`module: Node16`，产物为 CommonJS）完成，产物输出到 `dist/`
- 前端页面（`app/pages/**`）使用 ESM，由 webpack 处理（`tsconfig.json` 中 `module: ESNext` + `moduleResolution: Bundler`）
- 类型统一从包入口导入：`import type { Model } from "@wyj-fe/web-admin/types"`，无需在 tsconfig 配置 `paths`
- 路径别名：`$sys*` 指向框架内置（如 `$sysSchemaTable`、`$sysCurl`），`$business*` 指向业务侧
  （如 `$businessPages/*`、`$businessTypes/*`），构建期由框架 webpack 自动解析，IDE 由 tsconfig `paths` 解析

## 页面与组件扩展

- 自定义页面：在 `app/pages/` 下写入口 `entry.xxx.ts` + 页面组件
- dashboard 自定义页面：`app/pages/dashboard/` 下新增页面
- schema-view 动态组件：`app/pages/dashboard/complex-view/schema-view/components/` + `component-config.ts`
- schema-form 控件：`app/pages/widgets/schema-form/complex-view/` + `form-item-config.ts`
- schema-search-bar 控件：`app/pages/widgets/schema-search-bar/complex-view/` + `search-item-config.ts`
- webpack 扩展：`app/webpack.config.ts`（与内置配置 webpack-merge）
