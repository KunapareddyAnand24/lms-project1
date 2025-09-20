import { useState } from 'react'
import Login from './components/Login'
import StudentDashboard from './components/StudentDashboard'
import AdminDashboard from './components/AdminDashboard'
import InstructorDashboard from './components/InstructorDashboard'
import CourseCatalog from './components/CourseCatalog'
import Assignments from './components/Assignments'
import Calendar from './components/Calendar'
import Messages from './components/Messages'
import Progress from './components/Progress'
import UserManagement from './components/UserManagement'  // This should match the filename
import Analytics from './components/Analytics'
import Reports from './components/Reports'
import './App.css'

function App() {
  const [currentView, setCurrentView] = useState('login')
  const [user, setUser] = useState(null)
  const [enrolledCourses, setEnrolledCourses] = useState([])
  const [notification, setNotification] = useState(null)

  const showNotification = (message) => {
    setNotification(message)
    setTimeout(() => setNotification(null), 3000)
  }

  const handleLogin = (userData) => {
    setUser(userData)
    setCurrentView('dashboard')
  }

  const handleLogout = () => {
    setUser(null)
    setCurrentView('login')
  }

  const enrollInCourse = (course) => {
    if (!enrolledCourses.some(c => c.id === course.id)) {
      setEnrolledCourses([...enrolledCourses, {...course, progress: 0}])
      showNotification(`Successfully enrolled in ${course.title}`)
    } else {
      showNotification(`You are already enrolled in ${course.title}`)
    }
  }

  const renderView = () => {
    if (!user) return <Login onLogin={handleLogin} />
    
    switch(currentView) {
      case 'dashboard':
        if (user.role === 'student') {
          return <StudentDashboard 
            user={user} 
            onLogout={handleLogout} 
            setCurrentView={setCurrentView} 
            enrolledCourses={enrolledCourses}
          />
        } else if (user.role === 'admin') {
          return <AdminDashboard 
            user={user} 
            onLogout={handleLogout} 
            setCurrentView={setCurrentView}
          />
        } else if (user.role === 'instructor') {
          return <InstructorDashboard 
            user={user} 
            onLogout={handleLogout} 
            setCurrentView={setCurrentView}
          />
        }
        break
      case 'courses':
        return <CourseCatalog 
          user={user} 
          onLogout={handleLogout} 
          setCurrentView={setCurrentView}
          enrollInCourse={enrollInCourse}
          enrolledCourses={enrolledCourses}
        />
      case 'assignments':
        return <Assignments 
          user={user} 
          onLogout={handleLogout} 
          setCurrentView={setCurrentView}
        />
      case 'calendar':
        return <Calendar 
          user={user} 
          onLogout={handleLogout} 
          setCurrentView={setCurrentView}
        />
      case 'messages':
        return <Messages 
          user={user} 
          onLogout={handleLogout} 
          setCurrentView={setCurrentView}
        />
      case 'progress':
        return <Progress 
          user={user} 
          onLogout={handleLogout} 
          setCurrentView={setCurrentView}
          enrolledCourses={enrolledCourses}
        />
      case 'users':
        return <UserManagement 
          user={user} 
          onLogout={handleLogout} 
          setCurrentView={setCurrentView}
        />
      case 'analytics':
        return <Analytics 
          user={user} 
          onLogout={handleLogout} 
          setCurrentView={setCurrentView}
        />
      case 'reports':
        return <Reports 
          user={user} 
          onLogout={handleLogout} 
          setCurrentView={setCurrentView}
        />
      default:
        return <Login onLogin={handleLogin} />
    }
  }

  return (
    <div className="App">
      {notification && (
        <div className="notification">
          {notification}
        </div>
      )}
      {renderView()}
    </div>
  )
}

export default App