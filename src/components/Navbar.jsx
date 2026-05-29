import { FaSearch, FaTasks, FaCheckCircle, FaClock } from 'react-icons/fa'

function Navbar({ searchTerm, setSearchTerm, stats }) {
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="navbar-brand">
          <FaTasks />
          <span>TodoList</span>
        </div>
        
        <div className="search-box">
          <FaSearch />
          <input
            type="text"
            placeholder="Cari tugas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="stats">
          <div className="stat-item completed">
            <FaCheckCircle />
            <span>{stats.completed}</span>
          </div>
          <div className="stat-item pending">
            <FaClock />
            <span>{stats.pending}</span>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
