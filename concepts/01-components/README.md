# 01 — Components & JSX

## Vue recap

In Vue 3 you build UI with **Single File Components** (`.vue`):
- `<template>` — HTML with directives (`v-if`, `v-for`, `{{ }}`)
- `<script setup>` — logic, imports, reactive state
- `<style scoped>` — component styles

## React equivalent

React uses **function components** that return **JSX**:
- No separate template — JSX is JavaScript
- Props are function arguments: `function UserCard({ name })`
- Styles via `className` (not `class`)

## Side-by-side

| Vue                             | React |
|---------------------------------|-------|
| `<h3>{{ name }}</h3>`           | `<h3>{name}</h3>` |
| `:src="url"`                    | `src={url}` |
| `class="user-card"`             | `className="user-card"` |
| `defineProps({ name: String })` | `function Card({ name })` |

## Gotchas for Vue devs

1. **JSX must have one parent** — wrap siblings in `<>` (fragment) or `<div>`
2. **`class` → `className`**, `for` → `htmlFor`
3. **Self-closing tags** — `<img />` not `<img>`
4. **Comments** — `{/* comment */}` not `<!-- -->` in JSX

## Files to study

- `vue/ComponentsDemo.vue` + `vue/UserCard.vue`
- `react/ComponentsDemo.jsx` + `react/UserCard.jsx`

## Exercises

1. Add a `subtitle` prop to `UserCard` (e.g. show username below name) in **both** `vue/` and `react/`
2. Add a `loading` boolean prop — when true, show "Loading..." instead of user details
3. Change the card border color using an inline style bound to a prop `variant` (`'default'` | `'highlight'`)

**Next concept:** [02-props-events](../02-props-events/README.md)
