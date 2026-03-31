import React from "react";
import "./Footer.css";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className='footer'>
      <div className='container'>
        <div className='footer-content'>
          <div className='footer-section'>
            <h3>Professional Therapy Services</h3>
            <p>
              Providing compassionate and professional mental health support.
            </p>
          </div>
          <div className='footer-section'>
            <h4>Contact Info</h4>
            <p>Phone: 07791 733 827</p>
            <p>Locations: Hertford, Letchworth, London</p>
          </div>
          <div className='footer-section'>
            <h4>Office Hours</h4>
            <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
            <p>Saturday: 10:00 AM - 4:00 PM</p>
          </div>
        </div>
        <div className='footer-bottom'>
          <p>&copy; {currentYear} Radia Ruggieri. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
