# 03 — Local State

## Vue recap

```js
const count = ref(0)
const isDark = ref(false)

count.value++        // in script
// template: {{ count }}  — auto-unwraps .value
```

`reactive()` wraps objects; `ref()` is for primitives (or anything you replace wholesale).

## React equivalent

```js
const [count, setCount] = useState(0)
const [isDark, setIsDark] = useState(false)

setCount((c) => c + 1)   // functional update when based on previous
setIsDark((d) => !d)
```

**You cannot do `count++`** — React does not track mutations. Always use the setter.

## Side-by-side

| Vue | React |
|-----|-------|
| `ref(0)` | `useState(0)` |
| `count.value = 5` | `setCount(5)` |
| `count.value++` | `setCount(c => c + 1)` |
| `reactive({ x: 1 })` | `useState({ x: 1 })` + spread to update |
| Auto re-render on mutation | Re-render only when setter is called |

## Gotchas for Vue devs

1. **Never mutate state directly** — `state.push(item)` won't work; use `[...state, item]`
2. **Multiple useState vs one object** — either works; separate hooks are often clearer
3. **Functional updates** — `setCount(c => c + 1)` avoids stale closure bugs
4. **State is per-component instance** — same as Vue's component scope

## Files to study

- `vue/LocalStateDemo.vue`
- `react/LocalStateDemo.jsx`

## Exercises

1. Add a **step** state (default 1) — `+` and `−` buttons change count by `step`; add input to change step
2. Persist `count` to `localStorage` on change (preview of composables/hooks — we'll formalize in concept 08)
3. Add a third panel: **name** input that greets `"Hello, {name}!"` below the input

**Previous:** [02-props-events](../02-props-events/README.md) · **Next:** `04-derived-state` (coming soon)
