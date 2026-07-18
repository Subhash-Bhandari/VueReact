/**
 * Vue: ref() — mutate with .value in script, auto-unwrap in template
 * React: useState() — must call setter; updates are immutable
 */
import { useState } from 'react'

export default function LocalStateDemo() {
  const [count, setCount] = useState(0)
  const [isDark, setIsDark] = useState(false)

  return (
    <div className={`demo ${isDark ? 'dark' : ''}`}>
      <h2>Local State</h2>
      <p className="hint">
        Vue: <code>ref(count)</code> → React: <code>useState(0)</code> + setter function
      </p>

      <section className="panel">
        <p className="count">
          Count: <strong>{count}</strong>
        </p>
        <div className="actions">
          <button type="button" onClick={() => setCount((c) => c - 1)}>
            −
          </button>
          <button type="button" onClick={() => setCount((c) => c + 1)}>
            +
          </button>
          <button type="button" onClick={() => setCount(0)}>
            Reset
          </button>
        </div>
      </section>

      <section className="panel">
        <p>
          Theme: <strong>{isDark ? 'Dark' : 'Light'}</strong>
        </p>
        <button type="button" onClick={() => setIsDark((d) => !d)}>
          Toggle theme
        </button>
      </section>
    </div>
  )
}
