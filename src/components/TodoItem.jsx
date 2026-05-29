import { FaCheck, FaTrash } from 'react-icons/fa'

function TodoItem({ todo, toggleTodo, deleteTodo }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="todo-item">
      <div 
        className={`todo-checkbox ${todo.completed ? 'checked' : ''}`}
        onClick={() => toggleTodo(todo.id)}
      >
        {todo.completed && <FaCheck />}
      </div>
      
      <div className="todo-content">
        <p className={`todo-text ${todo.completed ? 'completed' : ''}`}>
          {todo.text}
        </p>
        <p className="todo-time">{formatDate(todo.createdAt)}</p>
      </div>
      
      <div className="todo-actions">
        <button 
          className="btn btn-danger"
          onClick={() => deleteTodo(todo.id)}
        >
          <FaTrash />
        </button>
      </div>
    </div>
  )
}

export default TodoItem
