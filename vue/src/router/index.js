import { createRouter, createWebHistory } from 'vue-router'
import { concepts } from '@shared/concepts.js'

const conceptRoutes = concepts
  .filter((c) => c.available)
  .map((concept) => {
    const loaders = {
      '01-components': () =>
        import('@concepts/01-components/vue/ComponentsDemo.vue'),
      '02-props-events': () =>
        import('@concepts/02-props-events/vue/PropsEventsDemo.vue'),
      '03-local-state': () =>
        import('@concepts/03-local-state/vue/LocalStateDemo.vue'),
    }

    return {
      path: `/concept/${concept.id}`,
      name: concept.id,
      component: loaders[concept.id],
      meta: { title: concept.title },
    }
  })

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/concept/01-components' },
    ...conceptRoutes,
  ],
})

export default router
