import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const Header = ({ cartCount, isLoggedIn, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <i className="fas fa-gem"></i>
            Geavia Jewellery
          </Link>
          
          <nav>
            <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
              <li><Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link></li>
              <li><Link to="/shop" onClick={() => setIsMenuOpen(false)}>Shop</Link></li>
              <li><Link to="/collections" onClick={() => setIsMenuOpen(false)}>Collections</Link></li>
              <li><Link to="/about" onClick={() => setIsMenuOpen(false)}>About</Link></li>
              <li><Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</Link></li>
            </ul>
          </nav>
          
          <div className="header-actions">
            <Link to="/shop" className="cart-icon">
              <i className="fas fa-shopping-cart"></i>
              {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
            </Link>
            {isLoggedIn ? (
              <div className="dropdown">
                <Link to="/profile" className="user-icon">
                  <i className="fas fa-user"></i>
                </Link>
                <div className="dropdown-menu">
                  <Link to="/profile">Profile</Link>
                  <button onClick={onLogout}>Logout</button>
                </div>
              </div>
            ) : (
              <Link to="/login" className="user-icon">
                <i className="fas fa-user"></i>
              </Link>
            )}
            <div className="mobile-menu-btn" onClick={toggleMenu}>
              <i className={isMenuOpen ? 'fas fa-times' : 'fas fa-bars'}></i>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header