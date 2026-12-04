
import { Link } from 'react-router-dom'
import './Header.css'

function Header() {
  return (
    <header className="site-header">

      {/* Logo */}
      <Link to="/" className="site-logo">
        <span className="logo-name">Errovin</span>
        <span className="logo-tagline">TIMELESS STYLE</span>
      </Link>

      {/* Navigation */}
      <nav className="header-nav">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/products">Collection</Link>
        {/* <Link to="/services">Services</Link> */}
        <Link to="/contact">Contact</Link>
      </nav>

      {/* Header Actions */}
      {/* <div className="header-actions">

        
        <Link to="/login" className="header-login">
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
          </svg>

          <span>Login</span>
        </Link>

      </div>*/}

    </header>
  )
}

export default Header
