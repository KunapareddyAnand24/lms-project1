const Sidebar = ({ user, onLogout, setCurrentView, active, role }) => {
  const studentMenu = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'courses', label: 'Browse Courses' },
    { id: 'assignments', label: 'Assignments' },
    { id: 'calendar', label: 'Calendar' },
    { id: 'messages', label: 'Messages' },
    { id: 'progress', label: 'Progress' }
  ]

  const instructorMenu = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'courses', label: 'My Courses' },
    { id: 'assignments', label: 'Assignments' },
    { id: 'analytics', label: 'Analytics' },
    { id: 'reports', label: 'Reports' }
  ]

  const adminMenu = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'courses', label: 'All Courses' },
    { id: 'users', label: 'Users' },
    { id: 'analytics', label: 'Analytics' },
    { id: 'reports', label: 'Reports' }
  ]

  const menuItems = role === 'student' ? studentMenu : 
                   role === 'instructor' ? instructorMenu : 
                   adminMenu

  return (
    <div className="sidebar">
      <h2>EduFlow</h2>
      <ul>
        {menuItems.map(item => (
          <li 
            key={item.id}
            className={active === item.id ? 'active' : ''} 
            onClick={() => setCurrentView(item.id)}
          >
            {item.label}
          </li>
        ))}
      </ul>
      
      <div style={{ marginTop: '2rem', padding: '1rem', borderTop: '1px solid #444' }}>
        <p>Welcome, {user.name}</p>
        <p><small>{user.role.charAt(0).toUpperCase() + user.role.slice(1)}</small></p>
        <button 
          onClick={onLogout} 
          style={{
            marginTop: '1rem',
            padding: '0.5rem',
            width: '100%',
            background: 'transparent',
            border: '1px solid #fff',
            color: '#fff',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Logout
        </button>
      </div>
    </div>
  )
}

export default Sidebar