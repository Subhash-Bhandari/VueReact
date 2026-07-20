<template>
  <article class="user-card" :style="{borderColor: variant == 'default' ? '#e2e8f0' : '#28f89b'}" v-if="!loading">
  <img
    class="avatar"
    :src="`https://api.dicebear.com/7.x/avataaars/svg?seed=${avatarSeed}`"
    :alt="`${name} avatar`"
  />
  <div class="info">
    <h3>{{ name }}</h3>
    <p>{{ subtitle }}</p>
    <p class="email">{{ email }}</p>
    <p class="company">{{ company }}</p>
  </div>
  </article>
  <article class="user-card" v-else>
    <p>Loading...</p>
  </article>
</template>

<script setup>
defineProps({
  name: { type: String, required: true },
  subtitle:{ type: String, required: true },
  email: { type: String, required: true },
  company: { type: String, required: true },
  avatarSeed: { type: String, default: 'user' },
  loading: { type: Boolean, default: true},
  variant: {type: String, default: 'default'}
})
</script>

<style scoped>
.user-card {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  background: #fff;
}

.avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: #f1f5f9;
}

.info h3 {
  margin: 0 0 0.25rem;
}

.email {
  margin: 0;
  color: #64748b;
  font-size: 0.9rem;
}

.company {
  margin: 0.25rem 0 0;
  font-size: 0.85rem;
  color: #94a3b8;
}
</style>
