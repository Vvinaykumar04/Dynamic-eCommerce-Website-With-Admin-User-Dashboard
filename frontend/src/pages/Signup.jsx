
import { useState } from 'react'
import { Link } from 'react-router-dom'
import API_URL from '../config/api';
import './Signup.css'

function Signup() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  return (
    <div className="signup-page">

      {/* Left Side - Image */}
      <div className="signup-image-section">
        <div className="signup-image-overlay">
          <span>ÉLAN</span>
          <h1>Elegance in Every Moment.</h1>
          <p>
            Discover timeless style, thoughtfully designed
            for the moments that matter.
          </p>
        </div>
      </div>

      {/* Right Side - Signup Form */}
      <div className="signup-form-section">
        <div className="signup-form-container">

          <Link to="/" className="signup-back-home">
            ← Back to Home
          </Link>

          <div className="signup-heading">
            <span className="signup-subtitle">JOIN ÉLAN</span>
            <h2>Create Account</h2>
            <p>Create your account and discover timeless elegance.</p>
          </div>

          <form className="signup-form">

            {/* Full Name */}
            <div className="signup-field">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                placeholder="Enter your full name"
              />
            </div>

            {/* Email */}
            <div className="signup-field">
              <label htmlFor="signup-email">Email Address</label>
              <input
                type="email"
                id="signup-email"
                placeholder="Enter your email"
              />
            </div>

            {/* Password */}
            <div className="signup-field">
              <label htmlFor="signup-password">Password</label>

              <div className="signup-password-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="signup-password"
                  placeholder="Enter your password"
                />

                <button
                  type="button"
                  className="signup-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="signup-field">
              <label htmlFor="confirm-password">Confirm Password</label>

              <div className="signup-password-wrapper">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  id="confirm-password"
                  placeholder="Confirm your password"
                />

                <button
                  type="button"
                  className="signup-password-toggle"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                >
                  {showConfirmPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {/* Create Account Button */}
            <button
              type="button"
              className="signup-submit-button"
            >
              CREATE ACCOUNT
            </button>

          </form>

          {/* Login Link */}
          <div className="signup-login-text">
            Already have an account?{' '}
            <Link to="/login">Sign In</Link>
          </div>

        </div>
      </div>

    </div>
  )
}

export default Signup
