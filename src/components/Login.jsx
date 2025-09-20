import { useState } from 'react'

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loginAs, setLoginAs] = useState('student')

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Extract name from email for display
    const emailName = email.split('@')[0]
    const userName = emailName.charAt(0).toUpperCase() + emailName.slice(1)
    
    onLogin({
      id: email,
      email,
      name: userName,
      role: loginAs
    })
  }

  return (
    <div className="login-container">
      <div className="login-left">
        <h1>EduFlow</h1>
        <p>Welcome to your learning management system</p>
      </div>
      <div className="login-right">
        <form className="login-form" onSubmit={handleSubmit}>
          <h2>Welcome Back</h2>
          <p>Sign in to your learning account</p>
          
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Login as</label>
            <select value={loginAs} onChange={(e) => setLoginAs(e.target.value)}>
              <option value="student">Student</option>
              <option value="instructor">Instructor</option>
              <option value="admin">Administrator</option>
            </select>
          </div>
          
          <button type="submit" className="login-btn">Sign In</button>
        </form>
      </div>
    </div>
  )
}

export default Login