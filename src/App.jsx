import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import Footer from './components/Footer'
import { FaTasks } from 'react-icons/fa'

const getInitialTodos = () => {
  const saved = localStorage.getItem('todos')
  return saved ? JSON.parse(saved) : []
}

function App() {
  const [todos, setTodos] = useState(getInitialTodos)
  const [searchTerm, setSearchTerm] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
      createdAt: new Date().toISOString()
    }
    setTodos([...todos, newTodo])
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const filteredTodos = todos.filter(todo => {
    const matchesSearch = todo.text.toLowerCase().includes(searchTerm.toLowerCase())
    if (filter === 'completed') return matchesSearch && todo.completed
    if (filter === 'pending') return matchesSearch && !todo.completed
    return matchesSearch
  })

  const stats = {
    total: todos.length,
    completed: todos.filter(t => t.completed).length,
    pending: todos.filter(t => !t.completed).length
  }

  return (
    <div className="app">
      <Navbar 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm}
        stats={stats}
      />
      
      <main className="main-content">
        <header className="hero">
          <div className="hero-icon">
            <FaTasks />
          </div>
          <h1>To-Do List</h1>
          <p>Kelola tugasmu dengan efisien dan terorganisir</p>
        </header>

        <TodoForm addTodo={addTodo} />
        
        <div className="filter-tabs">
          <button 
            className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            Semua ({stats.total})
          </button>
          <button 
            className={`filter-tab ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Selesai ({stats.completed})
          </button>
          <button 
            className={`filter-tab ${filter === 'pending' ? 'active' : ''}`}
            onClick={() => setFilter('pending')}
          >
            Belum Selesai ({stats.pending})
          </button>
        </div>

        <TodoList 
          todos={filteredTodos} 
          toggleTodo={toggleTodo} 
          deleteTodo={deleteTodo}
        />
      </main>

      <Footer />
    </div>
  )
}

export default App
