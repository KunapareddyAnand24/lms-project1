import Sidebar from './Sidebar'

const AdminDashboard = ({ user, onLogout, setCurrentView }) => {
  return (
    <div className="dashboard-container">
      <Sidebar 
        user={user} 
        onLogout={onLogout} 
        setCurrentView={setCurrentView} 
        active="dashboard"
        role="admin"
      />
      
      <div className="main-content">
        <div className="header">
          <h1>Admin Dashboard</h1>
          <div className="user-info">
            Welcome, {user.name} <br />
            <small>Administrator</small>
          </div>
        </div>
        
        <div className="welcome-section">
          <h2>System Overview</h2>
        </div>
        
        <div className="stats-grid">
          <div className="stat-card">
            <h3>256</h3>
            <p>Total Users</p>
          </div>
          <div className="stat-card">
            <h3>24</h3>
            <p>Total Courses</p>
          </div>
          <div className="stat-card">
            <h3>78%</h3>
            <p>System Load</p>
          </div>
          <div className="stat-card">
            <h3>12</h3>
            <p>Pending Requests</p>
          </div>
        </div>
        
        <div className="courses-section">
          <h2>Recent Activity</h2>
          <p>System events and notifications</p>
          
          <div className="course-card">
            <div className="course-info">
              <h3>New user registration</h3>
              <p>John Doe registered as a student</p>
              <span>2 hours ago</span>
            </div>
          </div>
          
          <div className="course-card">
            <div className="course-info">
              <h3>Course published</h3>
              <p>Advanced JavaScript course was published by Dr. Smith</p>
              <span>5 hours ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard