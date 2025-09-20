import Sidebar from './Sidebar'

const Calendar = ({ user, onLogout, setCurrentView }) => {
  const days = [];
  for (let i = 1; i <= 31; i++) {
    days.push(i);
  }

  const events = [
    { day: 5, title: 'Assignment Due', course: 'Web Development' },
    { day: 12, title: 'Live Session', course: 'JavaScript Advanced' },
    { day: 18, title: 'Exam', course: 'Java Programming' },
    { day: 25, title: 'Project Submission', course: 'AI & ML' }
  ];

  return (
    <div className="dashboard-container">
      <Sidebar 
        user={user} 
        onLogout={onLogout} 
        setCurrentView={setCurrentView} 
        active="calendar"
        role={user.role}
      />
      
      <div className="main-content">
        <div className="header">
          <h1>Calendar</h1>
          <div className="user-info">
            View your schedule and events
          </div>
        </div>
        
        <div className="calendar-container">
          <div className="calendar-header">
            <h2>September 2025</h2>
          </div>
          
          <div className="calendar-grid">
            <div className="calendar-day-header">Sun</div>
            <div className="calendar-day-header">Mon</div>
            <div className="calendar-day-header">Tue</div>
            <div className="calendar-day-header">Wed</div>
            <div className="calendar-day-header">Thu</div>
            <div className="calendar-day-header">Fri</div>
            <div className="calendar-day-header">Sat</div>
            
            {/* Empty days for the first of the month (Sept 1, 2025 is a Monday) */}
            <div className="calendar-day other-month"></div>
            
            {days.map(day => {
              const dayEvents = events.filter(event => event.day === day);
              return (
                <div key={day} className="calendar-day">
                  {day}
                  {dayEvents.map((event, index) => (
                    <div key={index} className="calendar-event" title={`${event.title} - ${event.course}`}>
                      {event.title}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Calendar