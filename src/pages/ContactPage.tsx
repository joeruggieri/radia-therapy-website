import React, { useState } from 'react';
import './ContactPage.css';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    preferredContact: 'email'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder for form submission logic
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I will get back to you within 24 hours.');
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: '',
      preferredContact: 'email'
    });
  };

  return (
    <div className="contact-page">
      <div className="container">
        {/* Header */}
        <section className="contact-header">
          <h1>Get In Touch</h1>
          <p className="lead">
            Ready to take the first step? I'm here to help you on your journey 
            to mental wellness. Contact me to schedule your consultation.
          </p>
        </section>

        <div className="contact-content">
          {/* Contact Form */}
          <section className="contact-form-section">
            <div className="card">
              <h2>Send Me a Message</h2>
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Full Name*</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="form-control"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email*</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="form-control"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="form-control"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="preferredContact">Preferred Contact Method</label>
                  <select
                    id="preferredContact"
                    name="preferredContact"
                    value={formData.preferredContact}
                    onChange={handleInputChange}
                    className="form-control"
                  >
                    <option value="email">Email</option>
                    <option value="phone">Phone</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message*</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="form-control"
                    placeholder="Please share what you'd like to discuss or any questions you have about therapy services..."
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary submit-btn">
                  Send Message
                </button>
              </form>

              <div className="privacy-note">
                <p>
                  <em>
                    Your privacy is important to me. All communications are confidential 
                    and will be handled according to professional therapy standards.
                  </em>
                </p>
              </div>
            </div>
          </section>

          {/* Contact Information */}
          <section className="contact-info-section">
            <div className="contact-info card">
              <h3>Contact Information</h3>
              <div className="info-item">
                <strong>Phone:</strong>
                <p>07791 733 827</p>
              </div>
              <div className="info-item">
                <strong>Practice Locations:</strong>
                <p>
                  Hertford, Hertfordshire SG13<br />
                  Letchworth, Hertfordshire<br />
                  London
                </p>
              </div>
              <div className="info-item">
                <strong>Session Fees:</strong>
                <p>From £70.00 per session</p>
              </div>
            </div>

            <div className="office-hours card">
              <h3>Availability</h3>
              <div className="hours-list">
                <div className="hours-item">
                  <span>Weekdays:</span>
                  <span>Daytime & Evening Available</span>
                </div>
                <div className="hours-item">
                  <span>Saturday:</span>
                  <span>Limited Morning Appointments</span>
                </div>
                <div className="hours-item">
                  <span>Session Length:</span>
                  <span>50 minutes</span>
                </div>
              </div>
              <p className="hours-note">
                I offer both open-ended and time-limited therapy, either in person 
                at my consulting rooms or online. Please contact me to discuss current 
                availability and suitable appointment times.
              </p>
            </div>

            <div className="emergency-info card">
              <h3>Crisis Support</h3>
              <p>
                If you are experiencing a mental health emergency, please contact:
              </p>
              <ul>
                <li><strong>911</strong> for immediate emergency services</li>
                <li><strong>988</strong> for the Suicide & Crisis Lifeline</li>
                <li>Your local emergency room</li>
              </ul>
            </div>
          </section>
        </div>

        {/* Additional Information */}
        <section className="additional-info">
          <div className="therapy-info card">
            <h3>Therapy Options</h3>
            <p>
              I offer both in-person sessions at my consulting rooms in Hertford, 
              Letchworth, and London, as well as online therapy sessions. Sessions 
              are typically 50 minutes long and can be arranged as open-ended or 
              time-limited therapy depending on your needs.
            </p>
            <p>
              <strong>Languages Available:</strong> English, French, Spanish, and Arabic
            </p>
            <p>
              <strong>Session Frequency:</strong> Usually once a week, though we may 
              agree to meet up to twice weekly in some situations.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ContactPage;