import './Legal.css'

const Legal = () => {
  return (
    <div className="legal">
      <div className="container">
        <div className="legal-content">
          <h1 className="legal-title">Legal Information</h1>
          
          <div className="legal-section">
            <h2 className="section-title">Terms of Service</h2>
            <p className="section-text">
              Please review our terms of service carefully before using our website or services.
            </p>
            <div className="placeholder-content">
              <p><strong>Terms of Service content will be added here.</strong></p>
              <ul>
                <li>Acceptance of terms</li>
                <li>Use of website</li>
                <li>User obligations</li>
                <li>Prohibited activities</li>
                <li>Intellectual property rights</li>
                <li>Limitation of liability</li>
                <li>Termination</li>
                <li>Governing law</li>
              </ul>
            </div>
          </div>

          <div className="legal-section">
            <h2 className="section-title">Privacy Policy</h2>
            <p className="section-text">
              We are committed to protecting your privacy and personal information.
            </p>
            <div className="placeholder-content">
              <p><strong>Privacy Policy content will be added here.</strong></p>
              <ul>
                <li>Information collection</li>
                <li>Use of information</li>
                <li>Information sharing</li>
                <li>Data security</li>
                <li>Cookies and tracking</li>
                <li>Third-party services</li>
                <li>Your rights</li>
                <li>Contact information</li>
              </ul>
            </div>
          </div>

          <div className="legal-section">
            <h2 className="section-title">Firearms Policy</h2>
            <p className="section-text">
              Important information regarding firearms sales and compliance.
            </p>
            <div className="placeholder-content">
              <p><strong>Firearms Policy content will be added here.</strong></p>
              <ul>
                <li>Age requirements</li>
                <li>Background check procedures</li>
                <li>State and federal compliance</li>
                <li>Shipping restrictions</li>
                <li>Transfer requirements</li>
                <li>Prohibited transactions</li>
                <li>Return and warranty policy</li>
              </ul>
            </div>
          </div>

          <div className="legal-section">
            <h2 className="section-title">Disclaimer</h2>
            <p className="section-text">
              General disclaimers and limitations of liability.
            </p>
            <div className="placeholder-content">
              <p><strong>Disclaimer content will be added here.</strong></p>
              <ul>
                <li>Website accuracy</li>
                <li>Product availability</li>
                <li>Pricing information</li>
                <li>Technical limitations</li>
                <li>Third-party content</li>
                <li>Limitation of liability</li>
              </ul>
            </div>
          </div>

          <div className="legal-section">
            <h2 className="section-title">Contact Information</h2>
            <div className="contact-info">
              <p>For legal inquiries or questions about our policies, please contact us:</p>
              <div className="contact-details">
                <p><strong>SRA Solutions LLC</strong></p>
                <p>Email: legal@srasolutions.com</p>
                <p>Phone: [Phone Number]</p>
                <p>Address: [Business Address]</p>
              </div>
            </div>
          </div>

          <div className="legal-footer">
            <p className="last-updated">
              <strong>Last Updated:</strong> [Date]
            </p>
            <p className="note">
              <em>This legal page is a template and requires review by legal counsel before use.</em>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Legal
