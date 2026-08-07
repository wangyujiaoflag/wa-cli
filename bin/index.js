#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const TEMPLATE_DIR = path.resolve(__dirname, "../template");

// create 可指定的范围（默认全部生成）
const ALL_SCOPES = ["app", "config", "model", "types"];

// 约定目录（保持目录结构完整，即使暂时没有文件）
const EMPTY_DIRS = {
  app: ["controller", "service", "middleware", "router", "router-schema", "extend", "pages/widgets"],
};

// 根级文件（任何场景运行都需要）
const ROOT_FILES = [
  ".gitignore",
  ".prettierignore",
  ".prettierrc.mjs",
  "commitlint.config.js",
  "eslint.config.mjs",
  "package.json",
  "server.ts",
  "tsconfig.json",
  "tsconfig.node.json",
  "README.md",
];

// husky 钩子（需要可执行权限）
const HUSKY_FILES = [".husky/pre-commit", ".husky/commit-msg"];

const command = process.argv[2];
const args = process.argv.slice(3);

function create(cwd, createArgs = []) {
  const scopes = createArgs.length > 0 ? createArgs : ALL_SCOPES;

  console.log(`[wa-cli] 开始生成工程目录: ${scopes.join(", ")}`);

  scopes.forEach(scope => {
    const source = path.resolve(TEMPLATE_DIR, scope);
    if (!fs.existsSync(source)) {
      console.warn(`[wa-cli] 未找到模板: ${scope}，跳过`);
      return;
    }

    const target = path.resolve(cwd, scope);
    copyDir(source, target);

    // 生成空约定目录
    (EMPTY_DIRS[scope] || []).forEach(dir => {
      const dirPath = path.resolve(target, dir);
      if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
        console.log(`[wa-cli] 生成目录: ${path.relative(cwd, dirPath)}`);
      }
    });
  });

  // 根级模板文件
  ROOT_FILES.forEach(file => {
    copyFile(path.resolve(TEMPLATE_DIR, file), path.resolve(cwd, file));
  });

  // husky 钩子
  HUSKY_FILES.forEach(file => {
    const target = path.resolve(cwd, file);
    copyFile(path.resolve(TEMPLATE_DIR, file), target);
    try {
      fs.chmodSync(target, 0o755);
    } catch (error) {
      // 权限设置失败不影响工程生成
    }
  });

  // 未初始化 git 时自动 git init
  if (!fs.existsSync(path.resolve(cwd, ".git"))) {
    try {
      execSync("git init", { cwd, stdio: "ignore" });
      console.log("[wa-cli] 已执行 git init");
    } catch (error) {
      console.log("[wa-cli] 未检测到 git 环境，请手动执行 git init");
    }
  }

  // 注入 @wyj-fe/web-admin 最新版本：脚手架模板无需随框架版本迭代而更新
  // （template/package.json 中的版本仅作为离线/获取失败时的兜底）
  try {
    const latest = execSync("npm view @wyj-fe/web-admin version", {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
      timeout: 15000,
    })
      .trim()
      .split("\n")[0];
    if (latest) {
      const pkgPath = path.resolve(cwd, "package.json");
      const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
      if (pkg.dependencies && pkg.dependencies["@wyj-fe/web-admin"]) {
        pkg.dependencies["@wyj-fe/web-admin"] = `^${latest}`;
        fs.writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`);
        console.log(`[wa-cli] @wyj-fe/web-admin 已注入最新版本 ^${latest}，无需随框架版本手动更新脚手架`);
      }
    }
  } catch (error) {
    console.log("[wa-cli] 获取 @wyj-fe/web-admin 最新版本失败，沿用模板默认版本");
  }

  // pnpm 场景自动生成 .npmrc：将包内依赖提升到根 node_modules，消费者无需手动安装框架依赖
  // （npm/yarn 默认平铺提升，无需该配置；shamefully-hoist 对 npm/yarn 无副作用，会被自动忽略）
  // 检测规则：存在 pnpm-lock.yaml 视为 pnpm；存在 package-lock.json/yarn.lock 视为 npm/yarn；
  // 均不存在时（例如通过 npx 在空目录创建，此时 npm_config_user_agent 无法反映真实意图）默认按 pnpm 生成，
  // 避免漏生成导致 pnpm 下框架依赖无法从业务代码解析
  const hasPnpmLock = fs.existsSync(path.resolve(cwd, "pnpm-lock.yaml"));
  const hasNpmOrYarnLock =
    fs.existsSync(path.resolve(cwd, "package-lock.json")) || fs.existsSync(path.resolve(cwd, "yarn.lock"));
  const isPnpm = hasPnpmLock || !hasNpmOrYarnLock;
  if (isPnpm && !fs.existsSync(path.resolve(cwd, ".npmrc"))) {
    fs.writeFileSync(
      path.resolve(cwd, ".npmrc"),
      "# @wyj-fe/wa-cli 自动生成：pnpm 依赖提升到根 node_modules，消费者无需手动安装框架依赖\n# 该配置仅对 pnpm 生效（npm/yarn 自动忽略）\nshamefully-hoist=true\n"
    );
    console.log("[wa-cli] 已生成 .npmrc（pnpm 依赖提升），请重新执行 pnpm install 使其生效");
  }

  console.log("");
  console.log("[wa-cli] 工程生成完成，接下来：");
  console.log("  1. pnpm install / npm install / yarn  # 安装依赖（npm/yarn 无需额外配置，开箱即用）");
  console.log("  2. pnpm dev                # 启动开发服务（Koa 8080，tsx 直接运行 TS 源码）");
  console.log("  3. pnpm dev:web            # 前端开发构建（HMR）");
  console.log("  4. pnpm build && pnpm prod # 生产构建（产物在 dist/）与生产启动");
  console.log("");
  console.log("  已内置工程基建：husky（pre-commit 执行 lint:check）+ commitlint 提交规范 + eslint + prettier");
}

if (command !== "create") {
  console.log(`
Usage:
  wa-cli create        生成完整的前后端工程（默认全部生成）
  wa-cli create app    只生成 app 目录
  wa-cli create app config model

Example:
  wa-cli create
`);
  process.exit(command ? 1 : 0);
}

module.exports = { create };
create(process.cwd(), args);

function copyDir(source, target) {
  if (!fs.existsSync(target)) {
    fs.mkdirSync(target, { recursive: true });
  }

  fs.readdirSync(source, { withFileTypes: true }).forEach(entry => {
    const srcPath = path.resolve(source, entry.name);
    const targetPath = path.resolve(target, entry.name);

    if (entry.isDirectory()) {
      copyDir(srcPath, targetPath);
      return;
    }

    copyFile(srcPath, targetPath);
  });
}

function copyFile(source, target) {
  if (!fs.existsSync(source)) {
    console.warn(`[wa-cli] 模板文件缺失，跳过: ${path.relative(TEMPLATE_DIR, source)}`);
    return;
  }

  if (fs.existsSync(target)) {
    console.log(`[wa-cli] 已存在，跳过: ${path.relative(process.cwd(), target)}`);
    return;
  }

  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(source, target);
  console.log(`[wa-cli] 生成: ${path.relative(process.cwd(), target)}`);
}
