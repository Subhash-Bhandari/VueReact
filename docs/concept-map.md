# Vue ↔ React Concept Map

Master glossary mapping Vue 3 (Composition API) to React.

| Vue | React | Notes |
|-----|-------|-------|
| `.vue` SFC | `.jsx` function component | React UI lives inside JavaScript |
| `<template>` | `return (...)` JSX | No separate template file |
| `{{ expr }}` | `{ expr }` | JSX uses curly braces |
| `:class` / `class` | `className` | React uses DOM attribute names |
| `@click` | `onClick` | camelCase event handlers |
| `props` | `props` | Same idea; React props are read-only |
| `$emit('save', data)` | `onSave(data)` callback prop | Child calls parent's function |
| `ref()` | `useState()` | React needs setter to update |
| `reactive()` | `useState({})` or multiple `useState` | Prefer immutable updates in React |
| `computed()` | `useMemo()` | React won't auto-track deps — you list them |
| `watch()` / `watchEffect()` | `useEffect()` | Dependency array controls when it runs |
| `onMounted()` | `useEffect(() => {}, [])` | Empty deps = mount only |
| `v-if` / `v-else` | `&&` / ternary | No directive — plain JS expressions |
| `v-for` | `.map()` | Always add `key` on list items |
| `v-model` | `value` + `onChange` | Controlled component pattern |
| Composable (`useX`) | Custom hook (`useX`) | Same pattern, different rules |
| `provide` / `inject` | `createContext` + `useContext` | Cross-tree data without prop drilling |
| Vue Router | React Router | `router-link` → `Link`, `useRoute` → `useParams` |
| Pinia | Zustand / Context + useReducer | Global state options |

## Mental model shifts

1. **Reactivity is explicit in React** — you call `setState`, you don't mutate.
2. **Hooks have rules** — only call at top level, same order every render.
3. **JSX is JavaScript** — `if`, `map`, ternary all work inline.

## Concept order

Work through `concepts/` folders sequentially: `01` → `02` → `03` → ...
