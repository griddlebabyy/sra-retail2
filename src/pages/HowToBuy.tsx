import './HowToBuy.css'

const HowToBuy = () => {
  return (
    <div className="how-to-buy">
      <div className="container">
        <div className="how-to-buy-content">
          <h1>How to Buy</h1>
          
          <div className="content-section">
            <h2>No Online Sales</h2>
            <p>
              SRA Solutions LLC does not offer online checkout or e-commerce functionality. 
              All sales are conducted through direct contact via phone or email to ensure 
              proper compliance with federal and state regulations.
            </p>
          </div>

          <div className="content-section">
            <h2>Purchase Process</h2>
            <div className="process-steps">
              <div className="step">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h3>Browse Inventory</h3>
                  <p>Review our current inventory listings to find items of interest.</p>
                </div>
              </div>
              
              <div className="step">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h3>Contact Us</h3>
                  <p>Call or email us with your inquiry, including item details and your requirements.</p>
                </div>
              </div>
              
              <div className="step">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h3>Verification & Compliance</h3>
                  <p>We'll verify your credentials and ensure all legal requirements are met.</p>
                </div>
              </div>
              
              <div className="step">
                <div className="step-number">4</div>
                <div className="step-content">
                  <h3>Complete Purchase</h3>
                  <p>Finalize your order through our secure, compliant sales process.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="content-section">
            <h2>Compliance Requirements</h2>
            <div className="compliance-info">
              <div className="compliance-item">
                <h3>FFL Transfers</h3>
                <p>
                  For non-law enforcement and non-government purchasers, all firearms 
                  must be transferred through a licensed Federal Firearms Licensee (FFL) 
                  in accordance with federal law.
                </p>
              </div>
              
              <div className="compliance-item">
                <h3>Agency Purchase Orders</h3>
                <p>
                  Government agencies and law enforcement departments may purchase 
                  directly with proper documentation and purchase orders.
                </p>
              </div>
              
              <div className="compliance-item">
                <h3>Contracting Inquiries</h3>
                <p>
                  For agency and government contracting inquiries, please include 
                  your RFQ (Request for Quote) number if applicable to expedite 
                  the procurement process.
                </p>
              </div>
            </div>
          </div>

          <div className="content-section">
            <h2>Contact Information</h2>
            <div className="contact-methods">
              <div className="contact-method">
                <h3>Primary Contact</h3>
                <p>
                  <a href="tel:+1-205-753-0955">(205) 753-0955</a>
                </p>
                <p>
                  <a href="mailto:nathanael.carpenter@srasolutionsusa.com">nathanael.carpenter@srasolutionsusa.com</a>
                </p>
                <p className="contact-note">Monday - Friday, 8:00 AM - 5:00 PM CST</p>
              </div>
              
              <div className="contact-method">
                <h3>Secondary Contact</h3>
                <p>
                  <a href="mailto:ethan.dobrindt@srasolutionsusa.com">ethan.dobrindt@srasolutionsusa.com</a>
                </p>
                <p className="contact-note">For additional support and inquiries</p>
              </div>
              
              <div className="contact-method">
                <h3>Main Website</h3>
                <p>
                  <a href="https://srasolutionsusa.com" target="_blank" rel="noopener noreferrer">srasolutionsusa.com</a>
                </p>
                <p className="contact-note">Visit our main website for more information</p>
              </div>
            </div>
          </div>

          <div className="content-section">
            <h2>Important Notes</h2>
            <ul className="important-notes">
              <li>All inventory is subject to prior sale</li>
              <li>Prices may vary based on quantity and terms</li>
              <li>Shipping and handling charges apply</li>
              <li>All sales are final and non-refundable</li>
              <li>Compliance with all applicable laws is required</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HowToBuy
