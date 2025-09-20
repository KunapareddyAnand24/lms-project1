import Sidebar from './Sidebar'

const UserManagement = ({ user, onLogout, setCurrentView }) => {
  const users = [
    {
      id: 1,
      name: "Alice Johnson",
      email: "alice@example.com",
      joinDate: "1/15/2024",
      lastActive: "2 hours ago",
      status: "active",
      role: "student",
      courses: 3
    },
    {
      id: 2,
      name: "Bob Smith",
      email: "bob@example.com",
      joinDate: "2/20/2024",
      lastActive: "1 day ago",
      status: "active",
      role: "instructor",
      courses: 5
    },
    {
      id: 3,
      name: "Charlie Brown",
      email: "charlie@example.com",
      joinDate: "3/5/2024",
      lastActive: "3 days ago",
      status: "inactive",
      role: "student",
      courses: 2
    },
    {
      id: 4,
      name: "Diana Prince",
      email: "diana@example.com",
      joinDate: "1/8/2024",
      lastActive: "5 hours ago",
      status: "active",
      role: "admin",
      courses: 0
    },
    {
      id: 5,
      name: "Ethan Hunt",
      email: "ethan@example.com",
      joinDate: "4/12/2024",
      lastActive: "Just now",
      status: "active",
      role: "student",
      courses: 1
    },
    {
      id: 6,
      name: "Fiona Gallagher",
      email: "fiona@example.com",
      joinDate: "5/18/2024",
      lastActive: "12 hours ago",
      status: "active",
      role: "instructor",
      courses: 3
    }
  ]

  return (
    <div className="dashboard-container">
      <Sidebar 
        user={user} 
        onLogout={onLogout} 
        setCurrentView={setCurrentView} 
        active="users"
        role={user.role}
      />
      
      <div className="main-content">
        <div className="header">
          <h1>User Management</h1>
          <div className="user-info">
            Welcome, {user.name} <br />
            <small>{user.role.charAt(0).toUpperCase() + user.role.slice(1)}</small>
          </div>
        </div>
        
        <p>Manage students, instructors, and administrators</p>
        
        <div className="search-bar">
          <input type="text" placeholder="Search users..." />
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
          <button className="enroll-btn">All Users</button>
          <button className="enroll-btn" style={{ background: '#6c757d' }}>Students</button>
          <button className="enroll-btn" style={{ background: '#6c757d' }}>Instructors</button>
          <button className="enroll-btn" style={{ background: '#6c757d' }}>Admins</button>
        </div>
        
        <h2>Users ({users.length})</h2>
        <p>All registered users in the system</p>
        
        <div className="users-list">
          {users.map(userItem => (
            <div key={userItem.id} className="user-item">
              <div className="user-info">
                <h3>{userItem.name}</h3>
                <p>{userItem.email}</p>
                <p>Joined: {userItem.joinDate} | Last active: {userItem.lastActive}</p>
              </div>
              <div>
                <span className={`user-status status-${userItem.status}`}>
                  {userItem.role} {userItem.status}
                </span>
                <span>{userItem.courses} courses</span>
                <div style={{ marginTop: '0.5rem' }}>
                  <button className="view-btn" style={{ marginRight: '0.5rem' }}>Edit</button>
                  <button className="upload-btn">View Profile</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default UserManagement