const Newsletter = () => {
  return (
    <section className="newsletter-section">
      <div className="container">
        <h2>Subscribe to Our Newsletter</h2>
        <p>Stay updated with our latest collections, exclusive offers, and jewelry care tips</p>
        <form className="newsletter-form">
          <input 
            type="email" 
            className="newsletter-input" 
            placeholder="Your email address" 
            required 
          />
          <button type="submit" className="newsletter-btn">Subscribe</button>
        </form>
      </div>
    </section>
  )
}

export default Newsletter