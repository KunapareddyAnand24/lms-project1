import Sidebar from './Sidebar'

const CourseCatalog = ({ user, onLogout, setCurrentView, enrollInCourse, enrolledCourses }) => {
  const courses = [
    {
      id: 1,
      title: "Web Development Fundamentals",
      instructor: "Dr. Sarah Johnson",
      description: "Learn HTML, CSS, and JavaScript from scratch",
      duration: "8 weeks",
      students: 1247,
      rating: 4.8,
      image: "webdev",
      nextLesson: "JavaScript Fundamentals"
    },
    {
      id: 2,
      title: "Advanced JavaScript",
      instructor: "Prof. Mike Chen",
      description: "Master modern JavaScript and ES6+ features",
      duration: "6 weeks",
      students: 892,
      rating: 4.9,
      image: "javascript",
      nextLesson: "Async Programming"
    },
    {
      id: 3,
      title: "Artificial Intelligence & ML",
      instructor: "Dr. Alan Turing",
      description: "Introduction to AI and Machine Learning concepts",
      duration: "10 weeks",
      students: 1563,
      rating: 4.7,
      image: "aiml",
      nextLesson: "Neural Networks"
    },
    {
      id: 4,
      title: "Java Programming",
      instructor: "Prof. James Gosling",
      description: "Comprehensive Java programming course",
      duration: "8 weeks",
      students: 2105,
      rating: 4.6,
      image: "java",
      nextLesson: "Object-Oriented Programming"
    },
    {
      id: 5,
      title: "Python for Data Science",
      instructor: "Dr. Emily Davis",
      description: "Data analysis and visualization with Python",
      duration: "7 weeks",
      students: 1872,
      rating: 4.8,
      image: "python",
      nextLesson: "Pandas Library"
    },
    {
      id: 6,
      title: "Cloud Computing",
      instructor: "Prof. Robert Smith",
      description: "Learn AWS, Azure and Google Cloud platforms",
      duration: "9 weeks",
      students: 1320,
      rating: 4.5,
      image: "cloud",
      nextLesson: "AWS Fundamentals"
    }
  ]

  const getImageStyle = (imageName) => {
    const colors = {
      webdev: ['#4e54c8', '#8f94fb'],
      javascript: ['#f0db4f', '#323330'],
      aiml: ['#ff6b6b', '#ff8e8e'],
      java: ['#5382a1', '#f89820'],
      python: ['#306998', '#ffd43b'],
      cloud: ['#ff9a9e', '#fad0c4']
    }
    
    return {
      background: `linear-gradient(135deg, ${colors[imageName][0]}, ${colors[imageName][1]})`
    }
  }

  return (
    <div className="dashboard-container">
      <Sidebar 
        user={user} 
        onLogout={onLogout} 
        setCurrentView={setCurrentView} 
        active="courses"
        role={user.role}
      />
      
      <div className="main-content">
        <div className="header">
          <h1>Course Catalog</h1>
          <div className="user-info">
            {user.role === 'student' ? 'Browse and enroll in courses' : 'Manage courses'}
          </div>
        </div>
        
        <div className="courses-grid">
          {courses.map(course => {
            const isEnrolled = enrolledCourses.some(c => c.id === course.id)
            
            return (
              <div key={course.id} className="course-card-grid">
                <div 
                  className="course-image" 
                  style={getImageStyle(course.image)}
                >
                  {course.title.split(' ')[0]}
                </div>
                <div className="course-content">
                  <h3>{course.title}</h3>
                  <p>by {course.instructor}</p>
                  <p>{course.description}</p>
                  
                  <div className="course-meta">
                    <span>{course.duration}</span>
                    <span>{course.students} students</span>
                    <span>⭐ {course.rating}</span>
                  </div>
                  
                  {user.role === 'student' ? (
                    <button 
                      className={`enroll-btn ${isEnrolled ? 'enrolled' : ''}`}
                      onClick={() => enrollInCourse(course)}
                      disabled={isEnrolled}
                    >
                      {isEnrolled ? 'Enrolled' : 'Enroll Now'}
                    </button>
                  ) : (
                    <button className="enroll-btn">Manage Course</button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default CourseCatalog