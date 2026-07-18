<template>
  <form class="editor" @submit.prevent="submit">
    <label>
      Edit task
      <input v-model="text" type="text" autofocus />
    </label>
    <div class="actions">
      <button type="submit">Save</button>
      <button type="button" @click="emit('cancel')">Cancel</button>
    </div>
  </form>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  initialText: { type: String, required: true },
})

const emit = defineEmits(['save', 'cancel'])

const text = ref(props.initialText)

watch(
  () => props.initialText,
  (value) => {
    text.value = value
  }
)

function submit() {
  emit('save', text.value.trim())
}
</script>

<style scoped>
.editor {
  padding: 1rem;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  background: #f8fafc;
}

.editor label {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  font-size: 0.9rem;
}

.editor input {
  padding: 0.5rem;
  border: 1px solid #cbd5e1;
  border-radius: 4px;
}

.actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 0.75rem;
}

.actions button {
  padding: 0.4rem 1rem;
  cursor: pointer;
}
</style>
