/**
 * Vue: Child communicates up via emit('save', payload)
 * React: Parent passes onSave callback; child calls onSave(payload)
 */
import { useState } from 'react'
import TaskEditor from './TaskEditor'

const initialTasks = [
  { id: 1, text: 'Learn Vue props' },
  { id: 2, text: 'Learn React callbacks' },
]

export default function PropsEventsDemo() {
  const [tasks, setTasks] = useState(initialTasks)
  const [editing, setEditing] = useState(null)

  function saveTask(newText) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === editing.id ? { ...task, text: newText } : task
      )
    )
    setEditing(null)
  }

  return (
    <div className="demo">
      <h2>Props &amp; Events</h2>
      <p className="hint">
        Vue: <code>emit(&apos;save&apos;, data)</code> → React:{' '}
        <code>onSave(data)</code> callback prop
      </p>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className="task-item">
            <span>{task.text}</span>
            <button type="button" onClick={() => setEditing({ ...task })}>
              Edit
            </button>
          </li>
        ))}
      </ul>

      {editing && (
        <TaskEditor
          initialText={editing.text}
          onSave={saveTask}
          onCancel={() => setEditing(null)}
        />
      )}
    </div>
  )
}
