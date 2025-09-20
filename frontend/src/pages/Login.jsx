import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [isLogin, setIsLogin] = useState(true)
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulate authentication
    console.log(isLogin ? 'Login attempt:' : 'Register attempt:', formData)
    
    // For demo purposes, just consider it successful
    onLogin()
    navigate('/profile')
  }

  return (
    <div className="page">
      <div className="container">
        <div className="form-container fade-in">
          <h2 className="form-title">{isLogin ? 'Login to Your Account' : 'Create an Account'}</h2>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-input"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="password" className="form-label">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                className="form-input"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
            
            {!isLogin && (
              <div className="form-group">
                <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  className="form-input"
                  required
                />
              </div>
            )}
            
            <button type="submit" className="btn form-btn">
              {isLogin ? 'Login' : 'Register'}
            </button>
          </form>
          
          <div className="auth-switch">
            <p>
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button 
                type="button" 
                className="text-link"
                onClick={() => setIsLogin(!isLogin)}
              >
                {isLogin ? 'Register here' : 'Login here'}
              </button>
            </p>
          </div>
          
          <div className="auth-divider">
            <span>Or continue with</span>
          </div>
          
          <div className="social-auth">
            <button className="btn btn-outline social-btn">
              <i className="fab fa-google"></i>
              Google
            </button>
            <button className="btn btn-outline social-btn">
              <i className="fab fa-facebook-f"></i>
              Facebook
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login