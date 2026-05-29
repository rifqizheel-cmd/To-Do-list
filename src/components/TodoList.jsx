import { FaClipboard } from 'react-icons/fa'
import TodoItem from './TodoItem'

function TodoList({ todos, toggleTodo, deleteTodo }) {
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">
          <FaClipboard />
        </div>
        <h3>Belum ada tugas</h3>
        <p>Tambahkan tugas baru untuk memulai</p>
      </div>
    )
  }

  return (
    <div className="todo-list">
      {todos.map((todo, index) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
          style={{ animationDelay: `${index * 0.05}s` }}
        />
      ))}
    </div>
  )
}

export default TodoList
