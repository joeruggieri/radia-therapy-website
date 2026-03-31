import React from "react";
import { Link } from "react-router-dom";
import "./HomePage.css";

const HomePage: React.FC = () => {
  return (
    <div className='home-page'>
      <div className='container'>
        {/* Hero Section */}
        <section className='hero'>
          <div className='hero-content'>
            <h1>Radia Ruggieri</h1>
            <h2 className='subtitle'>
              Psychodynamic Counsellor & Psychotherapist
            </h2>
            <h3 className='location-subtitle'>
              In-person therapy (Hertford, Letchworth, London) & online sessions
            </h3>
            <p className='hero-description'>
              I offer a reflective and confidential space where together we can
              explore your thoughts, feelings and relationships at your own
              pace. Psychodynamic therapy helps us understand how past
              experiences may influence the way we experience ourselves and
              others today.
            </p>
            <div className='hero-actions'>
              <Link to='/contact' className='btn btn-primary'>
                Schedule Consultation
              </Link>
              <Link to='/about' className='btn btn-secondary'>
                Learn More
              </Link>
            </div>
          </div>
          <div className='hero-image'>
            <img
              src='https://bacpweblive.blob.core.windows.net/profileimage/29545bbd-345a-4fe4-92c9-b261be923c24.jpg'
              alt='Radia Ruggieri - Psychodynamic Counsellor & Psychotherapist'
              className='profile-image'
            />
          </div>
        </section>

        {/* Services Section */}
        <section className='services'>
          <h2 className='section-title text-center'>Therapy Services</h2>
          <div className='services-grid'>
            <div className='service-card card'>
              <h3>Individual Therapy</h3>
              <p>
                Psychodynamic therapy for adults dealing with anxiety,
                depression, trauma, relationship issues, and life transitions.
                Sessions available in English, French, Spanish, and Arabic.
              </p>
            </div>
            <div className='service-card card'>
              <h3>Flexible Delivery</h3>
              <p>
                Both in-person sessions (Hertford, Letchworth, and London) and
                online therapy available. Open-ended and time-limited options to
                suit your needs.
              </p>
            </div>
            <div className='service-card card'>
              <h3>Professional Support</h3>
              <p>
                Specialized understanding of workplace stress, burnout, and
                work-life balance challenges, with over 15 years of experience
                in educational management.
              </p>
            </div>
          </div>
        </section>

        {/* Approach Section */}
        <section className='approach'>
          <div className='approach-content'>
            <h2>My Therapeutic Approach</h2>
            <p>
              My approach is relational and collaborative. You will not be left
              alone in silence; I engage actively in the process and we think
              together about what emerges in the room so that you feel heard and
              understood.
            </p>
            <p>
              Rather than offering quick solutions or advice, I support you in
              developing a deeper understanding of your feelings and
              experiences. Over time, therapy can help you notice patterns in
              your life and relationships and navigate difficulties with greater
              awareness and clarity.
            </p>
          </div>
        </section>

        {/* Call to Action */}
        <section className='cta'>
          <div className='cta-content text-center'>
            <h2>Ready to Begin Your Journey?</h2>
            <p>
              Take the first step towards positive change. I'm here to support
              you every step of the way.
            </p>
            <Link to='/contact' className='btn btn-primary'>
              Get Started Today
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomePage;
