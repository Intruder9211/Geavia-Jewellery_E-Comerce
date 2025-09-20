import { useState, useEffect } from 'react'

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      text: "I absolutely love the jewelry I purchased! The quality is exceptional for the price, and I receive compliments every time I wear them.",
      author: "Sarah Johnson",
      location: "New York",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&h=100&q=80"
    },
    {
      id: 2,
      text: "The customer service was outstanding, and my order arrived sooner than expected. The earrings are even more beautiful in person!",
      author: "Emily Chen",
      location: "California",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&h=100&q=80"
    },
    {
      id: 3,
      text: "I've purchased multiple pieces from Jewelry Luxe and have never been disappointed. Their collection is trendy and affordable.",
      author: "Michael Rodriguez",
      location: "Texas",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&h=100&q=80"
    }
  ]

  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    
    return () => clearInterval(interval)
  }, [testimonials.length])

  return (
    <section className="testimonials-section">
      <div className="container">
        <h2 className="section-title">What Our Customers Say</h2>
        <p className="section-subtitle">
          Hear from our satisfied customers about their experience with our jewelry
        </p>
        
        <div className="testimonials-container">
          <div className="testimonial">
            <div className="testimonial-content">
              <p>{testimonials[currentTestimonial].text}</p>
            </div>
            <div className="testimonial-author">
              <div className="author-avatar">
                <img src={testimonials[currentTestimonial].avatar} alt={testimonials[currentTestimonial].author} />
              </div>
              <div className="author-info">
                <h4>{testimonials[currentTestimonial].author}</h4>
                <p>{testimonials[currentTestimonial].location}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials