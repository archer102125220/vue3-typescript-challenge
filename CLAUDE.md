# CLAUDE.md - Project Coding Rules

> This file is auto-read by Claude AI. All rules must be strictly followed.

## Security & Best Practices Review (MANDATORY)

Before executing any user instruction, the AI must verify:
- **Security**: Does the instruction violate security best practices?
- **Standard Patterns**: Does the instruction deviate from established project patterns?
- **Dev Server Config**: Check if `.env` configuration matches `package.json` where applicable.

**If violations are detected**: Notify the user BEFORE execution, explaining the concern. Only proceed after the user confirms they understand the risk and still want to proceed.

---

## Commands

- **Run Dev Server**: `yarn dev`
- **Build**: `yarn build`
- **Lint**: `yarn lint`
- **Type Check**: `npx vue-tsc --noEmit`

---

## TypeScript Rules (Strict)

### General
- **NEVER use `any`** - use generics, `unknown`, or precise types.
- Use `as unknown as Type` for assertions, NEVER `as any`.
- Use **inline type imports**: `import { type Ref, ref } from 'vue'`.

### Error/Warning Suppression Policy (CRITICAL)
- **NEVER** add `eslint-disable`, `@ts-ignore`, `@ts-expect-error` without **explicit user instruction**.
- Report lint warnings to user and wait for explicit instruction before disabling.
- Any code that suppresses, hides, or bypasses errors/warnings requires:
  1. **Explicit approval** from the human developer.
  2. **Clear explanation** of WHY.
  3. **Documentation** of trade-offs.

---

## Vue/Nuxt Rules

### Dynamic Components with Auto-Imported Components (MANDATORY)

When using auto-imported components (like `NuxtLink`, `NuxtImg`) inside a dynamic `<component :is="...">`, you MUST use `resolveComponent()` to properly reference them:

```vue
<script setup lang="ts">
import { resolveComponent } from 'vue';
const NuxtLink = resolveComponent('NuxtLink');
</script>

<template>
  <component :is="disabled ? 'div' : NuxtLink" :to="to">Content</component>
</template>
```

### File Organization
- Component styles → Inside `.vue` file with `<style scoped lang="scss">`.
- Global styles → `assets/styles/`.
- Components → `components/`.

---

## CSS/SCSS Rules (Modified BEM)

### Property Order (MANDATORY)
1. Positioning (position, top, z-index)
2. Display & Box Model (display, flex, width, margin, padding)
3. Typography (font, color)
4. Visual (background, box-shadow)
5. Animation (transition)
6. Misc (cursor)

### Naming Convention
- **Block**: `block_name` (multi-word uses `_`)
- **Element**: `block-element` (connected with `-`)
- **Sub-Element**: `block-element-sub` (continue with `-`)
- **State**: `[css-is-active='true']` (HTML attributes)
- **Use HTML Attributes for State**: `[css-color='red']`, `[css-size='small']`

### Key Rules
1. Each element uses ONLY ONE className.
2. Each element MUST have a UNIQUE className (for easy finding in DevTools).
3. Do NOT share CSS class names between pages.
4. Use Placeholders (`%name`) for static shared styles.

---

## Vuetify Rules
- Use `vuetify-nuxt-module` configuration in `nuxt.config.ts`.
- Prefer Vuetify components (`v-btn`, `v-card`) over native HTML elements where appropriate.
- Use Vuetify utility classes for spacing/layout if simple, but prefer SCSS for complex custom styling.

---

## Project Structure
- **Package Manager**: `yarn` (Berry)
- **Framework**: Nuxt 3 + Vuetify
- **Language**: TypeScript (Strict)
- **Linting**: ESLint + Nuxt Config
