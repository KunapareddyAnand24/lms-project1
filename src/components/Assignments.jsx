import Sidebar from './Sidebar'

const Assignments = ({ user, onLogout, setCurrentView }) => {
  const assignments = [
    {
      id: 1,
      title: "JavaScript Fundamentals Assignment",
      course: "Web Development Fundamentals",
      deadline: "2025-09-25",
      totalMarks: 100,
      status: "pending"
    },
    {
      id: 2,
      title: "HTML/CSS Portfolio Project",
      course: "Web Development Fundamentals",
      deadline: "2025-09-20",
      totalMarks: 100,
      status: "submitted"
    },
    {
      id: 3,
      title: "Data Structures Implementation",
      course: "Java Programming",
      deadline: "2025-10-05",
      totalMarks: 100,
      status: "pending"
    }
  ]

  return (
    <div className="dashboard-container">
      <Sidebar 
        user={user} 
        onLogout={onLogout} 
        setCurrentView={setCurrentView} 
        active="assignments"
        role={user.role}
      />
      
      <div className="main-content">
        <div className="header">
          <h1>Assignments</h1>
          <div className="user-info">
            {user.role === 'student' ? 'Your assignments' : 'Assignment management'}
          </div>
        </div>
        
        <div className="assignments-list">
          {assignments.map(assignment => (
            <div key={assignment.id} className="assignment-item">
              <h3>{assignment.title}</h3>
              <p>Course: {assignment.course}</p>
              
              <div className="assignment-meta">
                <span>Deadline: {assignment.deadline}</span>
                <span>Total Marks: {assignment.totalMarks}</span>
                <span className={`status-${assignment.status}`}>
                  {assignment.status.charAt(0).toUpperCase() + assignment.status.slice(1)}
                </span>
              </div>
              
              <div className="assignment-actions">
                <button className="view-btn">View Details</button>
                {assignment.status === 'pending' && user.role === 'student' && (
                  <button className="upload-btn">Upload Submission</button>
                )}
                {user.role !== 'student' && (
                  <button className="upload-btn">Grade Submissions</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Assignments