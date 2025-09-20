import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import ProductGrid from '../components/ProductGrid'
import Categories from '../components/Categories'
import Testimonials from '../components/Testimonials'
import Newsletter from '../components/Newsletter'

const Home = ({ addToCart }) => {
  const [currentSlide, setCurrentSlide] = useState(0)
  
  useEffect(() => {
    // Animation on scroll
    const animateOnScroll = () => {
      const elements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .zoom-in')
      
      elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top
        const elementBottom = element.getBoundingClientRect().bottom
        const isVisible = (elementTop < window.innerHeight - 100) && (elementBottom > 0)
        
        if (isVisible) {
          element.classList.add('appear')
        }
      })
    }
    
    window.addEventListener('scroll', animateOnScroll)
    animateOnScroll() // Initial check
    
    return () => window.removeEventListener('scroll', animateOnScroll)
  }, [])
  
  useEffect(() => {
    // Auto slide every 3 seconds
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3)
    }, 3000)
    
    return () => clearInterval(slideInterval)
  }, [])

  const slides = [
    {
      title: "Summer Collection",
      description: "Discover our new summer jewelry collection inspired by the ocean and beach vibes",
      image: "https://images.unsplash.com/photo-1694062045776-f48d9b6de57e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8amV3ZWxsZXJ5JTIwbW9kZWx8ZW58MHx8MHx8fDA%3D",
      buttonText: "Shop Now",
      buttonLink: "/shop?collection=summer",
      color: "#f6d365"
    },
    {
      title: "Elegant Necklaces",
      description: "Find the perfect necklace to complement your style for any occasion",
      image: "https://images.unsplash.com/photo-1594140700783-f9e70c7abc25?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8amV3ZWxsZXJ5JTIwbW9kZWx8ZW58MHx8MHx8fDA%3D",
      buttonText: "View Collection",
      buttonLink: "/shop?category=necklaces",
      color: "#fda085"
    },
    {
      title: "Special Offers",
      description: "Limited time discounts on our most popular jewelry pieces",
      image: "https://images.unsplash.com/photo-1578822043018-0fd3a0293a5b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDZ8fHxlbnwwfHx8fHw%3D",
      buttonText: "See Offers",
      buttonLink: "/collections",
      color: "#f6d365"
    }
  ]

  return (
    <div className="home">
      {/* Hero Slider Section */}
      <section className="hero-slider">
        <div className="slider-container">
          {slides.map((slide, index) => (
            <div 
              key={index}
              className={`slide ${index === currentSlide ? 'active' : ''}`}
              style={{ backgroundImage: `linear-gradient(135deg, ${slide.color} 0%, #fda085 100%)` }}
            >
              <div className="container">
                <div className="slide-content">
                  <div className="slide-text">
                    <h1 className="slide-title">{slide.title}</h1>
                    <p className="slide-description">{slide.description}</p>
                    <Link to={slide.buttonLink} className="btn">{slide.buttonText}</Link>
                  </div>
                  <div className="slide-image">
                    <img src={slide.image} alt={slide.title} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="slider-nav">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`slider-dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            ></button>
          ))}
        </div>
      </section>

      {/* Feature Cards Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose Us</h2>
          <p className="section-subtitle">
            We offer the best quality artificial jewelry with unique designs and affordable prices
          </p>
          
          <div className="features-grid">
            <div className="feature-card fade-in">
              <div className="feature-icon">
                <i className="fas fa-gem"></i>
              </div>
              <h3>Premium Quality</h3>
              <p>Our jewelry is crafted with high-quality materials that look luxurious without the high price tag.</p>
            </div>
            
            <div className="feature-card fade-in">
              <div className="feature-icon">
                <i className="fas fa-shipping-fast"></i>
              </div>
              <h3>Fast Shipping</h3>
              <p>We deliver worldwide with fast and reliable shipping options. Free shipping on orders over $50.</p>
            </div>
            
            <div className="feature-card fade-in">
              <div className="feature-icon">
                <i className="fas fa-headset"></i>
              </div>
              <h3>24/7 Support</h3>
              <p>Our customer service team is always ready to help you with any questions or concerns.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <ProductGrid addToCart={addToCart} />

      {/* Categories */}
      <Categories />

      {/* Testimonials */}
      <Testimonials />

      {/* Newsletter */}
      <Newsletter />
    </div>
  )
}

export default Home