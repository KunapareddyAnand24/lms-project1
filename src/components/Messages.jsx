import Sidebar from './Sidebar'

const Messages = ({ user, onLogout, setCurrentView }) => {
  const messages = [
    {
      id: 1,
      from: "Dr. Sarah Johnson",
      subject: "Welcome to Web Development Course",
      preview: "I'm excited to have you in my class...",
      date: "2 days ago",
      read: false
    },
    {
      id: 2,
      from: "Course Administrator",
      subject: "Assignment Graded",
      preview: "Your submission for JavaScript Fundamentals has been graded...",
      date: "1 day ago",
      read: true
    },
    {
      id: 3,
      from: "Student Support",
      subject: "Upcoming Live Session",
      preview: "Reminder about our live Q&A session this Friday...",
      date: "3 days ago",
      read: true
    }
  ];

  return (
    <div className="dashboard-container">
      <Sidebar 
        user={user} 
        onLogout={onLogout} 
        setCurrentView={setCurrentView} 
        active="messages"
        role={user.role}
      />
      
      <div className="main-content">
        <div className="header">
          <h1>Messages</h1>
          <div className="user-info">
            Communicate with instructors and students
          </div>
        </div>
        
        <div className="users-list">
          {messages.map(message => (
            <div key={message.id} className="user-item" style={{backgroundColor: message.read ? 'white' : '#f0f8ff'}}>
              <div className="user-info">
                <h3>{message.from}</h3>
                <p><strong>{message.subject}</strong> - {message.preview}</p>
                <span>{message.date}</span>
              </div>
              <button className="continue-btn">View</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Messages