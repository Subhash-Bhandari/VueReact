import { useEffect, useState } from 'react'

export default function TaskEditor({ initialText, onSave, onCancel }) {
  const [text, setText] = useState(initialText)

  useEffect(() => {
    setText(initialText)
  }, [initialText])

  function handleSubmit(event) {
    event.preventDefault()
    onSave(text.trim())
  }

  return (
    <form className="editor" onSubmit={handleSubmit}>
      <label>
        Edit task
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          autoFocus
        />
      </label>
      <div className="actions">
        <button type="submit">Save</button>
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  )
}
