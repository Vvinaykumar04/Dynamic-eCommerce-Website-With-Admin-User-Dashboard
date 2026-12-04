import { useState, useEffect } from 'react'
import { validateContactForm } from '../validators/contactValidator'
import HomeLoader from '../components/HomeLoader';
import API_URL from '../config/api';
import './Contact.css'

function Contact() {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const [errors, setErrors] = useState({})
  const [successMessage, setSuccessMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }))

    // Clear field error while user types
    setErrors((previousErrors) => ({
      ...previousErrors,
      [name]: ''
    }))

    setSuccessMessage('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    setErrors({})
    setSuccessMessage('')
    
    const newErrors = validateContactForm(formData)
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    try {
      setSubmitting(true)
      const response = await fetch(`${API_URL}/api/contactMessage`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })
      
      const data = await response.json()
      if (!response.ok) {
        if (data.errors) {
          setErrors(data.errors)
        } else {
          alert(data.message || 'Something went wrong!')
        }
        return
      }
      
      setSuccessMessage(data.message)
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      })
    } catch (error) {
      alert('Unable to submit your message. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const [contactData, setContactData] = useState(null)
  const [error, setError]       = useState(null)

  useEffect(() => {
    fetch(`${API_URL}/api/contact`)
    .then((response) => {
      if (!response.ok) {
        throw new Error('Something went wrong!')
      }
      return response.json()
    })
    .then((data) => {
      setContactData(data)
    })
    .catch((error) => {
      console.error('API Error:', error)
      setError(error.message)
    })
  },[])

  if (error) {
    return <p>Error: {error}</p>
  }

  if (!contactData) {
    return <HomeLoader />;
  }

  return (
    <main className="contact-page">

      <section className="contact-heading">
        <h1>{contactData[0].heading}</h1>
        <p>{contactData[0].description}</p>
      </section>

      <section className="contact-container">

        {/* Left Section - Contact Details */}
        <div className="contact-details">
          <h2>Contact Information</h2>
          <p className="contact-subtitle">
            Feel free to reach out to us through any of the following details.
          </p>

          <div className="contact-info-item">
            <div className="contact-icon">✉</div>
            <div>
              <h3>Email Address</h3>
              <p>{contactData[0].email}</p>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-icon">☎</div>
            <div>
              <h3>Phone Number</h3>
              <p>{contactData[0].phone}</p>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-icon">⌖</div>
            <div>
              <h3>Office Address</h3>
              <p>{contactData[0].address}</p>
            </div>
          </div>

          <div className="contact-office-image">
            <img
              src={contactData[0].image_url}
              alt="Modern office interior"
            />
          </div>
        </div>

        {/* Right Section - Contact Form */}
        <div className="contact-form-section">
          <h2>Send Us a Message</h2>
          <p>Fill in the form below and we will get back to you.</p>

          <form onSubmit={handleSubmit} noValidate>

            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input type="text" id="name" name="name" placeholder="Enter your full name" value={formData.name} onChange={handleChange} />
              {errors.name && <small className="field-error">{errors.name}</small>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" name="email" placeholder="Enter your email" value={formData.email} onChange={handleChange} />
              {errors.email && <small className="field-error">{errors.email}</small>}
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input type="tel" id="phone" name="phone" placeholder="Enter your phone number" value={formData.phone} onChange={handleChange} />
              {errors.phone && <small className="field-error">{errors.phone}</small>}
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input type="text" id="subject" name="subject" placeholder="Enter subject" value={formData.subject} onChange={handleChange} />
              {errors.subject && <small className="field-error">{errors.subject}</small>}
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" placeholder="Write your message here..." value={formData.message} onChange={handleChange} />
              {errors.message && <small className="field-error">{errors.message}</small>}
            </div>

            {successMessage && (
              <div className="form-success">
                <span>✓</span> {successMessage}
              </div>
            )}

            <button type="submit" className="contact-submit-btn" disabled={submitting} >
              {submitting ? (
                <>
                  <span className="loader"></span>
                  Submitting...
                </>
              ) : (
                'Send Message'
              )}
            </button>

          </form>
        </div>

      </section>
    </main>
  )
}

export default Contact
