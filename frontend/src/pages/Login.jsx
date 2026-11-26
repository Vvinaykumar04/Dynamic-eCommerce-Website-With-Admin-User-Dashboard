
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Login.css'

function Login() {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="login-page">

      {/* Left Side - Image */}
      <div className="login-image-section">
        <div className="login-image-overlay">
          <span>ÉLAN</span>
          <h1>Elegance in Every Moment.</h1>
          <p>
            Discover timeless style, thoughtfully designed
            for the moments that matter.
          </p>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="login-form-section">
        <div className="login-form-container">

          <Link to="/" className="login-back-home">
            ← Back to Home
          </Link>

          <div className="login-heading">
            <span className="login-subtitle">WELCOME BACK</span>
            <h2>Sign In</h2>
            <p>Enter your details to access your account.</p>
          </div>

          <form className="login-form">

            {/* Email */}
            <div className="login-field">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                placeholder="Enter your email"
              />
            </div>

            {/* Password */}
            <div className="login-field">
              <label htmlFor="password">Password</label>

              <div className="password-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  placeholder="Enter your password"
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {/* Forgot Password */}
            <div className="login-options">
              <Link to="/forgot-password">
                Forgot Password?
              </Link>
            </div>

            {/* Login Button */}
            <button type="button" className="login-submit-button">
              SIGN IN
            </button>

          </form>

          {/* Signup */}
          <div className="login-signup-text">
            Don't have an account?{' '}
            <Link to="/signup">Create Account</Link>
          </div>

        </div>
      </div>

    </div>
  )
}

export default Login
