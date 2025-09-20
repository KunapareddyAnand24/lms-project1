import Sidebar from './Sidebar'

const InstructorDashboard = ({ user, onLogout, setCurrentView }) => {
  return (
    <div className="dashboard-container">
      <Sidebar 
        user={user} 
        onLogout={onLogout} 
        setCurrentView={setCurrentView} 
        active="dashboard"
        role="instructor"
      />
      
      <div className="main-content">
        <div className="header">
          <h1>Instructor Dashboard</h1>
          <div className="user-info">
            Welcome, {user.name} <br />
            <small>Instructor</small>
          </div>
        </div>
        
        <div className="welcome-section">
          <h2>Teaching Overview</h2>
        </div>
        
        <div className="stats-grid">
          <div className="stat-card">
            <h3>5</h3>
            <p>My Courses</p>
          </div>
          <div className="stat-card">
            <h3>347</h3>
            <p>Total Students</p>
          </div>
          <div className="stat-card">
            <h3>4.8</h3>
            <p>Average Rating</p>
          </div>
          <div className="stat-card">
            <h3>12</h3>
            <p>Assignments to Grade</p>
          </div>
        </div>
        
        <div className="courses-section">
          <h2>My Courses</h2>
          <p>Courses you are teaching</p>
          
          <div className="course-card">
            <div className="course-info">
              <h3>Web Development Fundamentals</h3>
              <p>1247 students enrolled</p>
              <div className="progress-bar">
                <div className="progress" style={{ width: '85%' }}></div>
              </div>
              <span>85% student completion rate</span>
            </div>
            <button className="continue-btn">Manage</button>
          </div>
          
          <div className="course-card">
            <div className="course-info">
              <h3>Advanced JavaScript</h3>
              <p>892 students enrolled</p>
              <div className="progress-bar">
                <div className="progress" style={{ width: '72%' }}></div>
              </div>
              <span>72% student completion rate</span>
            </div>
            <button className="continue-btn">Manage</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default InstructorDashboard