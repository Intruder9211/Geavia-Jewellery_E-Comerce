import { useEffect } from 'react'

const About = () => {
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

  const teamMembers = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Founder & CEO",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
      bio: "With over 15 years in the jewelry industry, Sarah founded Jewelry Luxe with a vision to make beautiful accessories accessible to everyone.",
      social: {
        twitter: "#",
        instagram: "#",
        linkedin: "#"
      }
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Head Designer",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
      bio: "Michael brings innovative designs inspired by global fashion trends. His creations have been featured in major fashion magazines.",
      social: {
        twitter: "#",
        instagram: "#",
        linkedin: "#"
      }
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Production Manager",
      image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
      bio: "Emily ensures every piece meets our quality standards. Her attention to detail is what makes our jewelry exceptional.",
      social: {
        twitter: "#",
        instagram: "#",
        linkedin: "#"
      }
    },
    {
      id: 4,
      name: "David Kim",
      role: "Marketing Director",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
      bio: "David connects our brand with customers worldwide through innovative marketing strategies and storytelling.",
      social: {
        twitter: "#",
        instagram: "#",
        linkedin: "#"
      }
    }
  ]

  const milestones = [
    { year: "2015", title: "Founded", description: "Geavia Jewellery was established with a small boutique store" },
    { year: "2017", title: "Online Launch", description: "Launched our e-commerce website to reach customers globally" },
    { year: "2019", title: "10K Customers", description: "Reached milestone of serving 10,000 happy customers" },
    { year: "2021", title: "Design Award", description: "Received the National Design Award for innovation in jewelry" },
    { year: "2023", title: "Global Expansion", description: "Expanded to ship to over 50 countries worldwide" }
  ]

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content fade-in">
            <h1>Our Story</h1>
            <p className="about-hero-subtitle">
              From a small boutique to a beloved brand, discover the journey behind Geavia Jewellery
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="about-story">
        <div className="container">
          <div className="story-grid">
            <div className="story-text slide-in-left">
              <h2>How It All Began</h2>
              <p>
                Geavia Jewellery was founded in 2015 with a simple mission: to create beautiful, 
                high-quality artificial jewelry that is accessible to everyone. What started as 
                a small boutique has grown into a beloved brand known for its unique designs 
                and commitment to quality.
              </p>
              <p>
                Our founder, Sarah Johnson, began making jewelry as a hobby. Friends and family 
                loved her creations so much that they encouraged her to start selling them. 
                Today, we have a team of talented designers and artisans who continue Sarah's 
                vision of creating jewelry that makes people feel special.
              </p>
              <div className="story-stats">
                <div className="stat">
                  <span className="stat-number">50,000+</span>
                  <span className="stat-label">Happy Customers</span>
                </div>
                <div className="stat">
                  <span className="stat-number">8</span>
                  <span className="stat-label">Years Experience</span>
                </div>
                <div className="stat">
                  <span className="stat-number">500+</span>
                  <span className="stat-label">Unique Designs</span>
                </div>
              </div>
            </div>
            <div className="story-image zoom-in">
              <img 
                src="https://images.unsplash.com/photo-1526947425960-945c6e72858f?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=700&q=80" 
                alt="Our workshop" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="about-values">
        <div className="container">
          <div className="section-header fade-in">
            <h2>Our Values</h2>
            <p>The principles that guide everything we do</p>
          </div>
          
          <div className="values-grid">
            <div className="value-card slide-in-left">
              <div className="value-icon">
                <i className="fas fa-gem"></i>
              </div>
              <h3>Quality Craftsmanship</h3>
              <p>We never compromise on the quality of our materials or craftsmanship. Every piece is carefully inspected before it reaches you.</p>
            </div>
            
            <div className="value-card fade-in">
              <div className="value-icon">
                <i className="fas fa-heart"></i>
              </div>
              <h3>Customer Love</h3>
              <p>Our customers are at the heart of everything we do. We're passionate about creating jewelry that brings joy to those who wear it.</p>
            </div>
            
            <div className="value-card slide-in-right">
              <div className="value-icon">
                <i className="fas fa-leaf"></i>
              </div>
              <h3>Sustainability</h3>
              <p>We're committed to ethical practices and minimizing our environmental impact through responsible sourcing and production.</p>
            </div>
            
            <div className="value-card slide-in-left">
              <div className="value-icon">
                <i className="fas fa-lightbulb"></i>
              </div>
              <h3>Innovation</h3>
              <p>We continuously explore new designs, materials, and techniques to stay at the forefront of jewelry trends.</p>
            </div>
            
            <div className="value-card fade-in">
              <div className="value-icon">
                <i className="fas fa-hand-holding-heart"></i>
              </div>
              <h3>Community</h3>
              <p>We believe in giving back and supporting the communities that inspire our designs and make our business possible.</p>
            </div>
            
            <div className="value-card slide-in-right">
              <div className="value-icon">
                <i className="fas fa-award"></i>
              </div>
              <h3>Excellence</h3>
              <p>We strive for excellence in every aspect of our business, from design to customer service to packaging.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="about-timeline">
        <div className="container">
          <div className="section-header fade-in">
            <h2>Our Journey</h2>
            <p>Key milestones in our growth and development</p>
          </div>
          
          <div className="timeline">
            {milestones.map((milestone, index) => (
              <div 
                key={index} 
                className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'} fade-in`}
              >
                <div className="timeline-content">
                  <div className="timeline-year">{milestone.year}</div>
                  <h3 className="timeline-title">{milestone.title}</h3>
                  <p>{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="about-team">
        <div className="container">
          <div className="section-header fade-in">
            <h2>Meet Our Team</h2>
            <p>The talented people behind Jewelry Luxe</p>
          </div>
          
          <div className="team-grid">
            {teamMembers.map(member => (
              <div key={member.id} className="team-card zoom-in">
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                  <div className="team-overlay">
                    <div className="social-links">
                      <a href={member.social.twitter}><i className="fab fa-twitter"></i></a>
                      <a href={member.social.instagram}><i className="fab fa-instagram"></i></a>
                      <a href={member.social.linkedin}><i className="fab fa-linkedin-in"></i></a>
                    </div>
                  </div>
                </div>
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <p className="team-bio">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta fade-in">
        <div className="container">
          <div className="cta-content">
            <h2>Join Our Journey</h2>
            <p>Become part of our story by exploring our collections or joining our team</p>
            <div className="cta-buttons">
              <a href="/shop" className="btn">Shop Now</a>
              <a href="/careers" className="btn btn-outline">View Careers</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About