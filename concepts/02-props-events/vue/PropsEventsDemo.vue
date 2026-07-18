<!--
  Vue: Child communicates up via $emit('save', payload)
  React: Parent passes onSave callback; child calls onSave(payload)
-->
<template>
  <div class="demo">
    <h2>Props &amp; Events</h2>
    <p class="hint">
      Vue: <code>emit('save', data)</code> → React: <code>onSave(data)</code> callback prop
    </p>

    <ul class="task-list">
      <li v-for="task in tasks" :key="task.id" class="task-item">
        <span>{{ task.text }}</span>
        <button type="button" @click="startEdit(task)">Edit</button>
      </li>
    </ul>

    <TaskEditor
      v-if="editing"
      :initial-text="editing.text"
      @save="saveTask"
      @cancel="editing = null"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import TaskEditor from './TaskEditor.vue'

const tasks = ref([
  { id: 1, text: 'Learn Vue props' },
  { id: 2, text: 'Learn React callbacks' },
])

const editing = ref(null)

function startEdit(task) {
  editing.value = { ...task }
}

function saveTask(newText) {
  const index = tasks.value.findIndex((t) => t.id === editing.value.id)
  if (index !== -1) {
    tasks.value[index] = { ...tasks.value[index], text: newText }
  }
  editing.value = null
}
</script>

<style scoped>
.demo {
  max-width: 480px;
}

.hint {
  color: #64748b;
  font-size: 0.9rem;
  margin-bottom: 1rem;
}

.task-list {
  list-style: none;
  padding: 0;
  margin: 0 0 1rem;
}

.task-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  border-bottom: 1px solid #e2e8f0;
}

.task-item button {
  padding: 0.25rem 0.75rem;
  cursor: pointer;
}
</style>
