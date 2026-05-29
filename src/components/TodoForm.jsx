import { useState } from 'react'
import { FaPlus } from 'react-icons/fa'

function TodoForm({ addTodo }) {
  const [text, setText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (text.trim()) {
      addTodo(text.trim())
      setText('')
    }
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <input
          type="text"
          placeholder="Tambah tugas baru..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          <FaPlus />
          <span>Tambah</span>
        </button>
      </div>
    </form>
  )
}

export default TodoForm
