# Vue3 TypeScript Challenge

> [English](./README.md) | **繁體中文**

基於 Nuxt 3、TypeScript 與 Vuetify 的現代化前端專案，並整合了完整的 AI Agent 開發規範。

## 🛠️ 技術對接 (Tech Stack)

- **框架**: [Nuxt 3](https://nuxt.com)
- **語言**: [TypeScript](https://www.typescriptlang.org) (Strict Mode)
- **UI 庫**: [Vuetify](https://vuetifyjs.com) (via `vuetify-nuxt-module`)
- **套件管理**: [Yarn 3](https://yarnpkg.com) (Berry) with `node-modules` linker
- **程式碼品質**:
  - ESLint (Nuxt Config)
  - Prettier (Integrated via ESLint)
  - Strict Type Checking (`vue-tsc`)

## 🚀 快速開始 (Getting Started)

確保您的環境已啟用 Yarn 3：
```bash
corepack enable
```

### 安裝依賴
```bash
yarn install
```

### 啟動開發伺服器
```bash
yarn dev
```

### 建置生產版本
```bash
yarn build
```

### 程式碼檢查
```bash
# Lint 檢查
yarn lint

# TypeScript 型別檢查
npx vue-tsc --noEmit
```

---

## 🤖 AI Agent 規範 (AI Rules)

本專案包含嚴格的 AI Agent 開發規範，所有 AI 在修改程式碼前必須閱讀。

### 核心規則檔
- **[GEMINI.md](./GEMINI.md)**: Gemini AI 專用規則
- **[CLAUDE.md](./CLAUDE.md)**: Claude AI 專用規則

### 詳細文件 (`docs/agent-rules/`)
- **[README.md](./docs/agent-rules/README.md)**: 規則導覽
- **[css-conventions.md](./docs/agent-rules/css-conventions.md)**: CSS/SCSS 開發規範 (Modified BEM)
- **[frontend-testing-guide.md](./docs/agent-rules/frontend-testing-guide.md)**: 前端測試指南

### Cursor 規則 (`.cursor/rules/`)
- `lint-policy.mdc`: Lint 禁用政策（未經允許嚴禁禁用 lint）
- `security-policy.mdc`: 資安與最佳實踐審查

---

## 📂 專案結構

```
.
├── .agent/rules/      # 通用 Agent 規則
├── .cursor/rules/     # Cursor IDE 專用規則
├── .yarn/             # Yarn 3 核心檔案
├── docs/
│   └── agent-rules/   # 詳細開發規範文件
├── CLAUDE.md          # Claude 核心指令
├── GEMINI.md          # Gemini 核心指令
├── eslint.config.mjs  # ESLint 設定
├── nuxt.config.ts     # Nuxt 設定
└── tsconfig.json      # TypeScript 設定
```
