# 02 — Props & Events

## Vue recap

- **Props down:** parent passes data via `defineProps`
- **Events up:** child calls `emit('save', payload)` and parent listens with `@save="handler"`

```vue
<TaskEditor :initial-text="text" @save="onSave" @cancel="onCancel" />
```

## React equivalent

There is no `$emit`. The parent passes **callback functions as props**:

```jsx
<TaskEditor initialText={text} onSave={onSave} onCancel={onCancel} />
```

Child calls `onSave(newText)` directly.

## Side-by-side

| Vue | React |
|-----|-------|
| `defineProps({ initialText: String })` | `function Editor({ initialText })` |
| `defineEmits(['save'])` | `onSave` prop (function) |
| `emit('save', value)` | `onSave(value)` |
| `@save="handler"` | `onSave={handler}` |
| `v-model` on input (in editor) | `value` + `onChange` (controlled input) |

## Gotchas for Vue devs

1. **Callback prop naming** — use `onSave`, `onCancel` (like DOM events: `onClick`)
2. **Props are read-only** — same as Vue; never mutate props in the child
3. **No `.sync` or `v-model` on custom components** (yet) — pass value + onChange manually

## Files to study

- `vue/PropsEventsDemo.vue` + `vue/TaskEditor.vue`
- `react/PropsEventsDemo.jsx` + `react/TaskEditor.jsx`

## Exercises

1. Add a **Delete** button on each task — emit/callback `onDelete(id)` to remove from parent list
2. Disable the Save button when input is empty (in both apps)
3. Add a `placeholder` prop to `TaskEditor` with default `"Enter task text"`

**Previous:** [01-components](../01-components/README.md) · **Next:** [03-local-state](../03-local-state/README.md)
