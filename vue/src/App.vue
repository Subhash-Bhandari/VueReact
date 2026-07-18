<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { concepts } from '@shared/concepts.js'

const route = useRoute()
const router = useRouter()

const currentId = computed(() => route.path.split('/').pop())

function goTo(id) {
  router.push(`/concept/${id}`)
}
</script>

<template>
  <div class="layout">
    <aside class="sidebar">
      <h1>Vue → React</h1>
      <p class="tag">Vue 3 runner</p>
      <nav>
        <ul>
          <li v-for="concept in concepts" :key="concept.id">
            <button
              type="button"
              class="nav-link"
              :class="{
                active: currentId === concept.id,
                disabled: !concept.available,
              }"
              :disabled="!concept.available"
              @click="goTo(concept.id)"
            >
              <span class="nav-id">{{ concept.id.split('-')[0] }}</span>
              {{ concept.title }}
              <span v-if="!concept.available" class="badge">soon</span>
            </button>
          </li>
        </ul>
      </nav>
      <p class="sidebar-foot">
        Edit code in <code>concepts/</code>
      </p>
    </aside>

    <main class="content">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  width: 260px;
  flex-shrink: 0;
  background: #0f172a;
  color: #e2e8f0;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
}

.sidebar h1 {
  font-size: 1.1rem;
  margin: 0 0 0.25rem;
}

.tag {
  margin: 0 0 1.25rem;
  font-size: 0.75rem;
  color: #42b883;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

nav ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  width: 100%;
  text-align: left;
  padding: 0.5rem 0.6rem;
  margin-bottom: 0.25rem;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: #cbd5e1;
  font-size: 0.85rem;
  cursor: pointer;
}

.nav-link:hover:not(.disabled) {
  background: #1e293b;
}

.nav-link.active {
  background: #42b883;
  color: #0f172a;
  font-weight: 600;
}

.nav-link.disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.nav-id {
  font-size: 0.7rem;
  opacity: 0.8;
  min-width: 1.25rem;
}

.badge {
  margin-left: auto;
  font-size: 0.65rem;
  text-transform: uppercase;
  opacity: 0.7;
}

.sidebar-foot {
  margin-top: auto;
  font-size: 0.75rem;
  color: #64748b;
}

.sidebar-foot code {
  color: #94a3b8;
}

.content {
  flex: 1;
  padding: 2rem;
  background: #f8fafc;
}
</style>
