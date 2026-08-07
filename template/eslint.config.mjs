import js from "@eslint/js";
import tseslint from "typescript-eslint";
import pluginVue from "eslint-plugin-vue";
import vueParser from "vue-eslint-parser";
import globals from "globals";
import prettierPlugin from "eslint-plugin-prettier";
import eslintConfigPrettier from "eslint-config-prettier";
import prettierOptions from "./.prettierrc.mjs";

// 确保 eslintConfigPrettier 是数组
const prettierConfigArray = Array.isArray(eslintConfigPrettier) ? eslintConfigPrettier : [eslintConfigPrettier];

export default [
  // ========================
  // 1. 全局忽略
  // ========================
  {
    ignores: ["node_modules/**", "public/**", "dist/**", "**/dist/**"],
  },

  // ========================
  // 2. 基础推荐规则 (ESLint 官方)
  // ========================
  js.configs.recommended,

  // ========================
  // 3. TypeScript 推荐规则
  // ========================
  ...tseslint.configs.recommended,

  // ========================
  // 4. Vue3 推荐规则
  // ========================
  ...pluginVue.configs["flat/recommended"],

  // ========================
  // 5. 全局配置 (语言选项 + 全局变量)
  // ========================
  {
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: "module",
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.es2021,
        $: "readonly",
        axios: "readonly",
        Vue: "readonly",
        defineProps: "readonly",
        defineEmits: "readonly",
        defineExpose: "readonly",
      },
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
  },

  // ========================
  // 6. Vue 文件配置
  //    - 使用 vue-eslint-parser 解析 <template>
  //    - 内部 <script> 委托给 @typescript-eslint/parser
  // ========================
  {
    files: ["**/*.vue"],
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        parser: tseslint.parser,
        ecmaVersion: 2021,
        sourceType: "module",
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    rules: {
      // --- Vue3 规则 ---
      "vue/multi-word-component-names": "off",
      "vue/valid-v-for": "off",
      "vue/no-multiple-template-root": "off",
      "vue/no-v-for-template-key": "off",
      "vue/require-default-prop": "off",
    },
  },

  // ========================
  // 7. TypeScript 文件配置
  // ========================
  {
    files: ["**/*.ts", "**/*.tsx"],
    rules: {
      "@typescript-eslint/explicit-module-boundary-types": "off",
    },
  },

  // ========================
  // 8. Prettier 集成配置
  // ========================
  {
    files: ["**/*.{js,ts,tsx,vue}"],
    plugins: {
      prettier: prettierPlugin,
    },
    rules: {
      // 将 Prettier 作为 ESLint 规则运行
      "prettier/prettier": ["error", prettierOptions],
    },
  },

  // ========================
  // 9. 关闭与 Prettier 冲突的 ESLint 规则 ✨ 新增
  //    使用 eslint-config-prettier 的 flat 配置
  // ========================
  ...prettierConfigArray,

  // ========================
  // 10. 自定义规则覆盖 (优先级最高，放在最后)
  // ========================
  {
    rules: {
      // ---------- TypeScript 相关 ----------
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
      "@typescript-eslint/no-unsafe-assignment": "warn",
      "@typescript-eslint/no-unsafe-member-access": "warn",
      "@typescript-eslint/no-unsafe-call": "warn",
      "@typescript-eslint/no-unsafe-return": "warn",
      "@typescript-eslint/explicit-module-boundary-types": "off",
      "@typescript-eslint/no-empty-object-type": "off",
      "@typescript-eslint/no-empty-function": "warn",
      "@typescript-eslint/no-require-imports": "off",
      '@typescript-eslint/triple-slash-reference': 'off',

      // ---------- 通用规则 ----------
      "no-unused-vars": "off",
      strict: "off",
      "valid-jsdoc": "off",
      "linebreak-style": "off",
      "array-bracket-spacing": "off",
      "prefer-promise-reject-errors": "off",
      "comma-dangle": "off",
      "newline-per-chained-call": "off",
      "no-loop-func": "off",
      "no-empty": "off",
      "no-else-return": "off",
      "no-unneeded-ternary": "off",
      "no-eval": "off",
      "prefer-destructuring": "off",
      "no-param-reassign": "off",
      "max-len": "off",
      "no-restricted-syntax": "off",
      "no-plusplus": "off",
      "no-useless-escape": "off",
      "no-nested-ternary": "off",
      radix: "off",
      "arrow-body-style": "off",
      "arrow-parens": "off",

      // ---------- 明确风格规则（以防 Prettier 未覆盖） ----------
      // 花括号空格（双重保障）
      "object-curly-spacing": ["error", "always"],
      // 分号（双重保障）
      semi: ["error", "always"],
      // 缩进（交给 Prettier）
      indent: "off",
      // 空格
      "no-trailing-spaces": "error",
      "eol-last": ["error", "always"],
    },
  },
];
