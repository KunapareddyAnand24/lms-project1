import Sidebar from './Sidebar'

const Progress = ({ user, onLogout, setCurrentView, enrolledCourses }) => {
  return (
    <div className="dashboard-container">
      <Sidebar 
        user={user} 
        onLogout={onLogout} 
        setCurrentView={setCurrentView} 
        active="progress"
        role={user.role}
      />
      
      <div className="main-content">
        <div className="header">
          <h1>Learning Progress</h1>
          <div className="user-info">
            Track your course completion and achievements
          </div>
        </div>
        
        <div className="stats-grid">
          <div className="stat-card">
            <h3>{enrolledCourses.length}</h3>
            <p>Enrolled Courses</p>
          </div>
          <div className="stat-card">
            <h3>{enrolledCourses.filter(c => c.progress === 100).length}</h3>
            <p>Completed Courses</p>
          </div>
          <div className="stat-card">
            <h3>{Math.round(enrolledCourses.reduce((sum, course) => sum + course.progress, 0) / (enrolledCourses.length || 1))}%</h3>
            <p>Average Progress</p>
          </div>
          <div className="stat-card">
            <h3>{enrolledCourses.filter(c => c.progress === 100).length}</h3>
            <p>Certificates Earned</p>
          </div>
        </div>
        
        <div className="courses-section">
          <h2>Course Progress</h2>
          
          {enrolledCourses.length > 0 ? (
            enrolledCourses.map(course => (
              <div key={course.id} className="course-card">
                <div className="course-info">
                  <h3>{course.title}</h3>
                  <p>by {course.instructor}</p>
                  <div className="progress-bar">
                    <div className="progress" style={{ width: `${course.progress}%` }}></div>
                  </div>
                  <span>{course.progress}% complete</span>
                </div>
                <div>
                  <p>Last accessed: 2 days ago</p>
                  <button className="continue-btn">Continue</button>
                </div>
              </div>
            ))
          ) : (
            <p>You haven't enrolled in any courses yet.</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Progress