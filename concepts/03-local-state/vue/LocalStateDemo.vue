<!--
  Vue: ref() for primitives, reactive() for objects
  React: useState() for everything — always use setter, never mutate
-->
<template>
  <div class="demo" :class="{ dark: isDark }">
    <h2>Local State</h2>
    <p class="hint">
      Vue: <code>ref(count)</code> + <code>count++</code> → React:
      <code>useState</code> + <code>setCount(c =&gt; c + 1)</code>
    </p>

    <section class="panel">
      <p class="count">Count: <strong>{{ count }}</strong></p>
      <div class="actions">
        <button type="button" @click="count--">−</button>
        <button type="button" @click="count++">+</button>
        <button type="button" @click="count = 0">Reset</button>
      </div>
    </section>

    <section class="panel">
      <p>Theme: <strong>{{ isDark ? 'Dark' : 'Light' }}</strong></p>
      <button type="button" @click="isDark = !isDark">Toggle theme</button>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const count = ref(0)
const isDark = ref(false)
</script>

<style scoped>
.demo {
  max-width: 480px;
  padding: 1rem;
  border-radius: 8px;
  transition: background 0.2s, color 0.2s;
}

.demo.dark {
  background: #1e293b;
  color: #f1f5f9;
}

.hint {
  color: #64748b;
  font-size: 0.9rem;
  margin-bottom: 1rem;
}

.demo.dark .hint {
  color: #94a3b8;
}

.panel {
  padding: 1rem;
  margin-bottom: 1rem;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
}

.demo.dark .panel {
  border-color: #334155;
}

.count {
  font-size: 1.25rem;
  margin: 0 0 0.75rem;
}

.actions {
  display: flex;
  gap: 0.5rem;
}

.actions button,
.panel > button {
  padding: 0.4rem 1rem;
  cursor: pointer;
}
</style>
