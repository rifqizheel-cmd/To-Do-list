function Footer() {
  const year = new Date().getFullYear()
  
  return (
    <footer className="footer">
      <p>
        Made with {' '}
        <span style={{ color: '#ef4444' }}>♥</span>
        {' '} | To-Do List App © {year}
      </p>
    </footer>
  )
}

export default Footer
