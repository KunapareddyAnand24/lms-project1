import Sidebar from './Sidebar'

const Reports = ({ user, onLogout, setCurrentView }) => {
  const reports = [
    {
      id: 1,
      title: "Student Enrollment Report",
      description: "Overview of student enrollment across all courses",
      date: "2025-09-15",
      type: "PDF"
    },
    {
      id: 2,
      title: "Course Completion Statistics",
      description: "Analysis of course completion rates and trends",
      date: "2025-09-10",
      type: "Excel"
    },
    {
      id: 3,
      title: "Revenue Report",
      description: "Financial overview of course subscriptions and payments",
      date: "2025-09-05",
      type: "PDF"
    }
  ];

  return (
    <div className="dashboard-container">
      <Sidebar 
        user={user} 
        onLogout={onLogout} 
        setCurrentView={setCurrentView} 
        active="reports"
        role={user.role}
      />
      
      <div className="main-content">
        <div className="header">
          <h1>Reports</h1>
          <div className="user-info">
            Generate and view system reports
          </div>
        </div>
        
        <div className="courses-grid">
          {reports.map(report => (
            <div key={report.id} className="course-card-grid">
              <div className="course-image" style={{background: 'linear-gradient(135deg, #667eea, #764ba2)'}}>
                {report.type}
              </div>
              <div className="course-content">
                <h3>{report.title}</h3>
                <p>{report.description}</p>
                
                <div className="course-meta">
                  <span>Generated: {report.date}</span>
                  <span>Format: {report.type}</span>
                </div>
                
                <button className="enroll-btn">Download</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Reports