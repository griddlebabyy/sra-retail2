import './Contact.css'

const Contact = () => {
  return (
    <div className="contact">
      <div className="container">
        <div className="contact-content">
          <h1>Contact Us</h1>
          
          <div className="contact-intro">
            <p>
              Ready to make a purchase or have questions about our inventory? 
              Get in touch with our team for personalized service and expert guidance.
            </p>
          </div>

          <div className="contact-info">
            <div className="company-info">
              <h2>SRA Solutions LLC</h2>
              <div className="address">
                <p>1234 Defense Drive</p>
                <p>Suite 100</p>
                <p>Birmingham, AL 35203</p>
              </div>
              <div className="main-site-link">
                <a href="https://srasolutionsusa.com" target="_blank" rel="noopener noreferrer" className="main-site-btn">
                  Visit Main Site ↗
                </a>
              </div>
            </div>

            <div className="contact-methods">
              <div className="contact-method">
                <h3>Primary Contact</h3>
                <p className="contact-detail">
                  <a href="tel:+1-205-753-0955">(205) 753-0955</a>
                </p>
                <p className="contact-detail">
                  <a href="mailto:nathanael.carpenter@srasolutionsusa.com">nathanael.carpenter@srasolutionsusa.com</a>
                </p>
                <p className="contact-hours">
                  Monday - Friday: 8:00 AM - 5:00 PM CST<br />
                  Saturday: 9:00 AM - 2:00 PM CST<br />
                  Sunday: Closed
                </p>
              </div>

              <div className="contact-method">
                <h3>Secondary Contact</h3>
                <p className="contact-detail">
                  <a href="mailto:ethan.dobrindt@srasolutionsusa.com">ethan.dobrindt@srasolutionsusa.com</a>
                </p>
                <p className="contact-note">
                  For additional support and inquiries
                </p>
              </div>
            </div>
          </div>

          <div className="contact-cta">
            <h2>Ready to Get Started?</h2>
            <p>
              Browse our inventory and contact us with any questions. 
              We're here to help you find exactly what you need.
            </p>
            <div className="cta-actions">
              <a href="/inventory" className="btn btn--primary">
                Browse Inventory
              </a>
              <a href="tel:+1-205-753-0955" className="btn btn--secondary">
                Call Now
              </a>
            </div>
          </div>

          <div className="business-info">
            <h2>Business Information</h2>
            <div className="info-grid">
              <div className="info-item">
                <h4>Business Hours</h4>
                <p>Monday - Friday: 8:00 AM - 5:00 PM CST</p>
                <p>Saturday: 9:00 AM - 2:00 PM CST</p>
                <p>Sunday: Closed</p>
              </div>
              
              <div className="info-item">
                <h4>Service Area</h4>
                <p>Nationwide shipping available</p>
                <p>Local pickup available in Birmingham area</p>
              </div>
              
              <div className="info-item">
                <h4>Payment Methods</h4>
                <p>Wire transfer</p>
                <p>Company check</p>
                <p>Government purchase orders</p>
              </div>
              
              <div className="info-item">
                <h4>Compliance</h4>
                <p>Licensed firearms dealer</p>
                <p>FFL transfers available</p>
                <p>All sales comply with federal and state law</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
