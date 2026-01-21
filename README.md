# Vue3 TypeScript Challenge

> **English** | [繁體中文](./README.zh-TW.md)

A modern frontend project based on Nuxt 3, TypeScript, and Vuetify, integrated with comprehensive AI Agent coding rules.

## 🛠️ Tech Stack

- **Framework**: [Nuxt 3](https://nuxt.com)
- **Language**: [TypeScript](https://www.typescriptlang.org) (Strict Mode)
- **UI library**: [Vuetify](https://vuetifyjs.com) (via `vuetify-nuxt-module`)
- **Package Manager**: [Yarn 3](https://yarnpkg.com) (Berry) with `node-modules` linker
- **Code Quality**:
  - ESLint (Nuxt Config)
  - Prettier (Integrated via ESLint)
  - Strict Type Checking (`vue-tsc`)

## 🚀 Getting Started

Ensure Yarn 3 is enabled in your environment:
```bash
corepack enable
```

### Install Dependencies
```bash
yarn install
```

### Start Development Server
```bash
yarn dev
```

### Build for Production
```bash
yarn build
```

### Code Quality Checks
```bash
# Run Lint
yarn lint

# Run Type Check
npx vue-tsc --noEmit
```

---

## 🤖 AI Agent Rules

This project includes strict AI Agent coding rules that all AIs must read before modifying code.

### Core Rule Files
- **[GEMINI.md](./GEMINI.md)**: Rules for Gemini AI
- **[CLAUDE.md](./CLAUDE.md)**: Rules for Claude AI

### Detailed Documentation (`docs/agent-rules/`)
- **[README.md](./docs/agent-rules/README.md)**: Rule Navigation
- **[css-conventions.md](./docs/agent-rules/css-conventions.md)**: CSS/SCSS Development Conventions (Modified BEM)
- **[frontend-testing-guide.md](./docs/agent-rules/frontend-testing-guide.md)**: Frontend Testing Guide

### Cursor Rules (`.cursor/rules/`)
- `lint-policy.mdc`: Lint Disable Policy (Strictly forbidden without approval)
- `security-policy.mdc`: Security & Best Practices Review

---

## 📂 Project Structure

```
.
├── .agent/rules/      # General Agent Rules
├── .cursor/rules/     # Cursor IDE Specific Rules
├── .yarn/             # Yarn 3 Core Files
├── docs/
│   └── agent-rules/   # Detailed Agent Rule Docs
├── CLAUDE.md          # Claude Core Instructions
├── GEMINI.md          # Gemini Core Instructions
├── eslint.config.mjs  # ESLint Configuration
├── nuxt.config.ts     # Nuxt Configuration
└── tsconfig.json      # TypeScript Configuration
```
