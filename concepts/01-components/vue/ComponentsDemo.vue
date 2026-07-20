<!--
  Vue mental model → React mental model
  - Vue: Single File Component (.vue) with <template>, <script>, <style>
  - React: Function that returns JSX — UI and logic in one .jsx file
-->
<template>
  <div class="demo">
    <h2>Components &amp; JSX</h2>
    <p class="hint">
      Vue uses a <code>&lt;template&gt;</code> block. React uses JSX inside
      <code>return (...)</code>.
    </p>

    <UserCard
      :name="user.name"
      :subtitle="user.username" 
      :email="user.email"
      :company="user.company.name"
      :avatar-seed="user.username"
      :loading="user.loading"
      variant="default"
    />
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { fetchUser } from '@shared/api/client'
import UserCard from './UserCard.vue'

const user = ref({
  name: '',
  email: '',
  company: { name: '' },
  username: 'user',
  loading: true,
  })
  
  onMounted(async () => {
    const { data } = await fetchUser(1)
    if (data) user.value = data
    user.value.loading = false
  })
</script>

<style scoped>
.demo {
  max-width: 480px;
}

.hint {
  color: #64748b;
  font-size: 0.9rem;
  margin-bottom: 1.25rem;
}
</style>
