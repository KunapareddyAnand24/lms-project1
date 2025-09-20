import Sidebar from './Sidebar'

const Analytics = ({ user, onLogout, setCurrentView }) => {
  return (
    <div className="dashboard-container">
      <Sidebar 
        user={user} 
        onLogout={onLogout} 
        setCurrentView={setCurrentView} 
        active="analytics"
        role={user.role}
      />
      
      <div className="main-content">
        <div className="header">
          <h1>Analytics</h1>
          <div className="user-info">
            {user.role === 'admin' ? 'System-wide analytics' : 'Course performance analytics'}
          </div>
        </div>
        
        <div className="stats-grid">
          <div className="stat-card">
            <h3>1,247</h3>
            <p>Total Students</p>
          </div>
          <div className="stat-card">
            <h3>24</h3>
            <p>Total Courses</p>
          </div>
          <div className="stat-card">
            <h3>87%</h3>
            <p>Completion Rate</p>
          </div>
          <div className="stat-card">
            <h3>4.7/5</h3>
            <p>Average Rating</p>
          </div>
        </div>
        
        <div className="courses-section">
          <h2>Course Performance</h2>
          
          <div className="course-card">
            <div className="course-info">
              <h3>Web Development Fundamentals</h3>
              <p>Enrollment: 1,247 students</p>
              <div className="progress-bar">
                <div className="progress" style={{ width: '85%' }}></div>
              </div>
              <span>85% completion rate</span>
            </div>
            <div>
              <p>Average rating: 4.8/5</p>
              <button className="continue-btn">View Details</button>
            </div>
          </div>
          
          <div className="course-card">
            <div className="course-info">
              <h3>Advanced JavaScript</h3>
              <p>Enrollment: 892 students</p>
              <div className="progress-bar">
                <div className="progress" style={{ width: '78%' }}></div>
              </div>
              <span>78% completion rate</span>
            </div>
            <div>
              <p>Average rating: 4.9/5</p>
              <button className="continue-btn">View Details</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics