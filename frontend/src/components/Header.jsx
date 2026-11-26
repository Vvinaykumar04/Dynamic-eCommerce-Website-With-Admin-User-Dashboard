
import { Link } from 'react-router-dom'
import './Header.css'

function Header() {
  return (
    <header>
      <div className="logo">
        MY WEBSITE
      </div>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About Us</Link>
        <Link to="/products">Products</Link>
        <Link to="/services">Services</Link>
        <Link to="/contact">Contact Us</Link>
      </nav>
    </header>
  )
}

export default Header
