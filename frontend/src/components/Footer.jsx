
import { Link } from 'react-router-dom'
import {
  FaInstagram,
  FaFacebookF,
  FaPinterestP,
  FaWhatsapp
} from 'react-icons/fa'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">

        <div className="footer-about">
          <h2>Errovin</h2>
          <p>
            Discover elegance in every detail. Explore our
            exclusive collection of women's bags, crafted
            to complement your style and make every moment
            effortlessly fashionable.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/services">Collections</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        <div className="footer-links">
          <h3>Policy</h3>          
          <Link to="/privacy">Privacy</Link>
          <Link to="/shipping">Shipping</Link>
          <Link to="/return">Return</Link>
          <Link to="term-condition">Term & Condition</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact Information</h3>
          <p>Email: dummy@gmail.com</p>
          <p>Phone: +91 9525401610</p>

          <div className="footer-social">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
              <FaInstagram />
            </a>

            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">
              <FaFacebookF />
            </a>

            <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer" aria-label="Pinterest">
              <FaPinterestP />
            </a>

            <a href="https://www.whatsapp.com/" target="_blank" rel="noreferrer" aria-label="WhatsApp">
              <FaWhatsapp />
            </a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 ERROVIN. All Rights Reserved.</p>
      </div>

    </footer>
  )
}

export default Footer
