# Project Instructions

This document defines the coding standards and rules for AI agents working on this project.

## Core Principles

1. **TypeScript Safety**: Never use `any` type
2. **Package Manager**: Use `yarn` (Berry) exclusively
3. **i18n**: Use `vue-i18n` (if implemented later)
4. **Vue 3**: Use Composition API with `<script setup lang="ts">`

## Security Policy

Before executing potentially risky instructions:
1. Warn the user about violations
2. Wait for explicit confirmation
3. Only then proceed

## Error/Warning Suppression Policy (CRITICAL):
Any code that suppresses errors/warnings (eslint-disable, @ts-ignore, empty catch blocks) requires:
1. Explicit approval from human developer
2. Clear explanation of WHY this is needed
3. Always fix root cause first; suppression is last resort


## File Structure

```
vue3-typescript-challenge/
├── assets/               # Global assets and styles
├── components/           # React components
├── composables/          # Vue Composables
├── layouts/              # Nuxt Layouts
├── pages/                # Nuxt Pages
├── plugins/              # Nuxt Plugins
├── public/               # Public assets
├── server/               # Server routes
├── utils/                # Utilities and modules
└── .agent/               # Agent rules
```

## Related Documentation

- [GEMINI.md](../../GEMINI.md)
