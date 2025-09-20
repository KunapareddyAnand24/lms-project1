import Sidebar from './Sidebar'

const StudentDashboard = ({ user, onLogout, setCurrentView, enrolledCourses }) => {
  const completedCourses = enrolledCourses.filter(course => course.progress === 100).length
  const totalProgress = enrolledCourses.length > 0 
    ? Math.round(enrolledCourses.reduce((sum, course) => sum + course.progress, 0) / enrolledCourses.length)
    : 0

  return (
    <div className="dashboard-container">
      <Sidebar 
        user={user} 
        onLogout={onLogout} 
        setCurrentView={setCurrentView} 
        active="dashboard"
        role="student"
      />
      
      <div className="main-content">
        <div className="header">
          <h1>Welcome back, {user.name}!</h1>
          <div className="user-info">
            Student Dashboard
          </div>
        </div>
        
        <div className="welcome-section">
          <h2>Continue your learning journey</h2>
        </div>
        
        <div className="stats-grid">
          <div className="stat-card">
            <h3>{enrolledCourses.length}</h3>
            <p>Enrolled Courses</p>
          </div>
          <div className="stat-card">
            <h3>{completedCourses}</h3>
            <p>Completed</p>
          </div>
          <div className="stat-card">
            <h3>{totalProgress}%</h3>
            <p>Total Progress</p>
          </div>
          <div className="stat-card">
            <h3>{completedCourses}</h3>
            <p>Certificates</p>
          </div>
        </div>
        
        <div className="courses-section">
          <h2>Continue Learning</h2>
          <p>Pick up where you left off</p>
          
          {enrolledCourses.length > 0 ? (
            enrolledCourses.map(course => (
              <div key={course.id} className="course-card">
                <div className="course-info">
                  <h3>{course.title}</h3>
                  <p>Next: {course.nextLesson || "Introduction"}</p>
                  <div className="progress-bar">
                    <div className="progress" style={{ width: `${course.progress}%` }}></div>
                  </div>
                  <span>{course.progress}% complete</span>
                </div>
                <button className="continue-btn">Continue</button>
              </div>
            ))
          ) : (
            <p>You haven't enrolled in any courses yet. Browse courses to get started.</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default StudentDashboard