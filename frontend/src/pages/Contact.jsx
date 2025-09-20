// Contact.jsx
import React, { useState } from "react";
import { useForm } from "react-hook-form";

export default function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const [success, setSuccess] = useState(null);

  const onSubmit = async (data) => {
    console.log(data);
    setSuccess({ message: "✅ Message sent successfully!", error: false });
    reset();
    setTimeout(() => setSuccess(null), 4000);
  };

  return (
    <section className="contact-section">
      <div className="contact-card">
        <h2 className="contact-title">Get in Touch</h2>
        <p className="contact-subtitle">
          Have a project in mind? Let’s build something amazing.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Name */}
          <div>
            <label className="contact-label">Your Name</label>
            <input
              type="text"
              placeholder="Enter name"
              {...register("name", { required: true })}
              className="contact-input"
            />
            {errors.name && (
              <p className="contact-error-text">Name is required</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="contact-label">Your Email</label>
            <input
              type="email"
              placeholder="Enter email"
              {...register("email", { required: true })}
              className="contact-input"
            />
            {errors.email && (
              <p className="contact-error-text">Email is required</p>
            )}
          </div>

          {/* Subject */}
          <div>
            <label className="contact-label">Subject</label>
            <input
              type="text"
              placeholder="Enter subject"
              {...register("subject", { required: true })}
              className="contact-input"
            />
            {errors.subject && (
              <p className="contact-error-text">Subject is required</p>
            )}
          </div>

          {/* Message */}
          <div>
            <label className="contact-label">Your Message</label>
            <textarea
              rows="4"
              placeholder="Type your message..."
              {...register("message", { required: true })}
              className="contact-textarea"
            />
            {errors.message && (
              <p className="contact-error-text">Message is required</p>
            )}
          </div>

          {/* Checkbox */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              {...register("consent", { required: true })}
              className="contact-checkbox"
            />
            <span className="text-sm text-gray-600">
              I agree to the terms & conditions.
            </span>
          </div>
          {errors.consent && (
            <p className="contact-error-text">You must agree first</p>
          )}

          {/* Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="contact-btn"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </form>

        {/* Success Message */}
        {success && (
          <div
            className={
              success.error ? "contact-alert error" : "contact-alert success"
            }
          >
            {success.message}
          </div>
        )}
      </div>

      {/* Embedded CSS */}
      <style>{`
        .contact-section {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
          background: #f9fafb;
          padding: 2rem;
        }

        .contact-card {
          width: 100%;
          max-width: 420px;
          background: #ffffff;
          border-radius: 1rem;
          padding: 2rem;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }

        .contact-title {
          font-size: 1.8rem;
          font-weight: bold;
          color: #111827;
          margin-bottom: 0.5rem;
          text-align: center;
        }

        .contact-subtitle {
          text-align: center;
          color: #6b7280;
          margin-bottom: 1.5rem;
        }

        .contact-label {
          display: block;
          font-size: 0.9rem;
          font-weight: 500;
          color: #374151;
          margin-bottom: 0.3rem;
        }

        .contact-input,
        .contact-textarea {
          width: 100%;
          border: 1px solid #d1d5db;
          border-radius: 0.5rem;
          padding: 0.6rem 0.8rem;
          font-size: 0.95rem;
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }

        .contact-input:focus,
        .contact-textarea:focus {
          border-color: #0ea5e9;
          box-shadow: 0 0 0 3px rgba(14,165,233,0.3);
          outline: none;
        }

        .contact-checkbox {
          width: 1rem;
          height: 1rem;
          border: 1px solid #9ca3af;
          border-radius: 0.25rem;
        }

        .contact-btn {
          width: 100%;
          background-color: #0284c7;
          color: #ffffff;
          font-weight: 600;
          padding: 0.7rem;
          border-radius: 0.5rem;
          transition: transform 0.2s ease, background-color 0.3s ease;
          border: none;
          cursor: pointer;
        }

        .contact-btn:hover {
          background-color: #0369a1;
          transform: translateY(-2px);
        }

        .contact-btn:active {
          transform: translateY(0);
        }

        .contact-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .contact-error-text {
          color: #dc2626;
          font-size: 0.8rem;
          margin-top: 0.2rem;
        }

        .contact-alert {
          margin-top: 1rem;
          padding: 0.75rem;
          border-radius: 0.5rem;
          font-weight: 500;
          text-align: center;
        }

        .contact-alert.success {
          background: #ecfdf5;
          color: #065f46;
          border: 1px solid #6ee7b7;
        }

        .contact-alert.error {
          background: #fef2f2;
          color: #991b1b;
          border: 1px solid #fca5a5;
        }
      `}</style>
    </section>
  );
}






/*import React from 'react'
import { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    })
  }

  return (
    <div className="page">
      <div className="container">
        <div className="page-header fade-in">
          <h1 className="page-title">Contact Us</h1>
          <p className="page-subtitle">
            Have questions or feedback? We'd love to hear from you!
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info fade-in">
            <h2>Get In Touch</h2>
            <p>We're here to help with any questions about our products, orders, or anything else.</p>
            
            <div className="contact-details">
              <div className="contact-item">
                <i className="fas fa-map-marker-alt"></i>
                <div>
                  <h3>Address</h3>
                  <p>123 Jewelry Street, Fashion District, NY 10001</p>
                </div>
              </div>
              
              <div className="contact-item">
                <i className="fas fa-phone"></i>
                <div>
                  <h3>Phone</h3>
                  <p>(123) 456-7890</p>
                </div>
              </div>
              
              <div className="contact-item">
                <i className="fas fa-envelope"></i>
                <div>
                  <h3>Email</h3>
                  <p>info@jewelrylux.com</p>
                </div>
              </div>
              
              <div className="contact-item">
                <i className="fas fa-clock"></i>
                <div>
                  <h3>Hours</h3>
                  <p>Monday-Friday: 9am-6pm</p>
                  <p>Saturday: 10am-4pm</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-container fade-in">
            <form className="form-container" onSubmit={handleSubmit}>
              <h2 className="form-title">Send us a Message</h2>
              
              <div className="form-group">
                <label htmlFor="name" className="form-label">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="form-input"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email" className="form-label">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-input"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="subject" className="form-label">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  className="form-input"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="message" className="form-label">Message</label>
                <textarea
                  id="message"
                  name="message"
                  className="form-input form-textarea"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              
              <button type="submit" className="btn form-btn">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact*/