import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-column">
            <h3>Geavia Jewellery</h3>
            <p>Creating beautiful, affordable jewelry for every occasion and style.</p>
            <div className="social-links">
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-pinterest-p"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
            </div>
          </div>
          
          <div className="footer-column">
            <h3>Shop</h3>
            <Link to="/shop?category=necklaces">Necklaces</Link>
            <Link to="/shop?category=earrings">Earrings</Link>
            <Link to="/shop?category=bracelets">Bracelets</Link>
            <Link to="/shop?category=rings">Rings</Link>
            <Link to="/collections">New Arrivals</Link>
          </div>
          
          <div className="footer-column">
            <h3>Customer Service</h3>
            <Link to="/contact">Contact Us</Link>
            <a href="#">Shipping & Returns</a>
            <a href="#">Size Guide</a>
            <a href="#">FAQs</a>
            <a href="#">Privacy Policy</a>
          </div>
          
          <div className="footer-column">
            <h3>Contact Info</h3>
            <p><i className="fas fa-map-marker-alt"></i> 123 Jewelry Street, Fashion District</p>
            <p><i className="fas fa-phone"></i>  +91 8147349242</p>
            <p><i className="fas fa-envelope"></i> geaviaofficial@gmail.com</p>
          </div>
        </div>
        
        <div className="copyright">
          <p>&copy; 2025 Geavia Jewellery . All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer