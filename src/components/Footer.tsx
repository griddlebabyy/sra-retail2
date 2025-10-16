import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        {/* Bottom Info Section */}
        <div className="bottom-info">
          <div className="bottom-info-content">
            <Link to="/contact" className="bottom-info-link">Contact</Link>
            <Link to="/news" className="bottom-info-link">News</Link>
            <Link to="/how-to-buy" className="bottom-info-link">How to Buy</Link>
            <Link to="/legal" className="bottom-info-link">Legal</Link>
            <a 
              href="https://srasolutionsusa.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bottom-info-link"
            >
              Law Enforcement Page
            </a>
          </div>
        </div>

        <div className="footer-content">
          <div className="footer-legal">
            <p className="legal-text">
              Inventory subject to prior sale. All firearms sales comply with federal and state law. No online checkout.
            </p>
          </div>
          
          <div className="footer-links">
            <Link to="/how-to-buy" className="footer-link">
              How to Buy
            </Link>
            <Link to="/contact" className="footer-link">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
