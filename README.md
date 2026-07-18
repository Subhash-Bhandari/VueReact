# Vue → React Learning Workspace

Learn React by comparing it side-by-side with Vue 3, one concept at a time.

## Quick start

```bash
# Terminal 1 — Vue runner
cd vue && npm install && npm run dev

# Terminal 2 — React runner
cd react && npm install && npm run dev
```

Open both URLs in your browser (Vue: `:5173`, React: `:5174`). Use the sidebar to navigate concepts.

## How to learn

1. Open `concepts/01-components/README.md`
2. Run both apps → navigate to **01-components**
3. Compare Vue vs React code in `concepts/01-components/vue/` and `concepts/01-components/react/`
4. Complete exercises in the README
5. Move to the next concept when ready

## Concept index

| # | Folder | Status |
|---|--------|--------|
| 01 | `concepts/01-components` | Ready |
| 02 | `concepts/02-props-events` | Ready |
| 03 | `concepts/03-local-state` | Ready |
| 04 | `concepts/04-derived-state` | Coming soon |
| 05 | `concepts/05-side-effects` | Coming soon |
| 06 | `concepts/06-lists-conditionals` | Coming soon |
| 07 | `concepts/07-forms` | Coming soon |
| 08 | `concepts/08-composition` | Coming soon |
| 09 | `concepts/09-context` | Coming soon |
| 10 | `concepts/10-routing` | Coming soon |
| 11 | `concepts/11-global-state` | Coming soon |

## Project structure

```
concepts/     ← YOU edit code here (one folder per concept)
shared/       ← API helpers shared by both apps
vue/          ← Vue 3 runner app
react/        ← React 18 runner app
docs/         ← Concept map + API reference
```

See [docs/concept-map.md](docs/concept-map.md) for the full Vue ↔ React glossary.
