import React from "react";
import { Link } from "react-router-dom";
import "./AboutPage.css";

const AboutPage: React.FC = () => {
  return (
    <div className='about-page'>
      <div className='container'>
        {/* Header Section */}
        <section className='about-header'>
          <div className='about-intro'>
            <h1>About Radia Ruggieri</h1>
            <p className='lead'>
              Psychodynamic Counsellor & Psychotherapist dedicated to helping
              individuals achieve mental wellness and personal growth through
              collaborative, reflective therapy.
            </p>
          </div>
          <div className='about-image'>
            <img
              src='https://bacpweblive.blob.core.windows.net/profileimage/29545bbd-345a-4fe4-92c9-b261be923c24.jpg'
              alt='Radia Ruggieri - Psychodynamic Counsellor & Psychotherapist'
              className='profile-image'
            />
          </div>
        </section>

        {/* Biography Section */}
        <section className='biography card'>
          <h2>Professional Background</h2>
          <p>
            I am a psychodynamic counsellor and psychotherapist who offers a
            reflective and confidential space where together we can explore your
            thoughts, feelings and relationships at your own pace. My approach
            is relational and collaborative - you will not be left alone in
            silence; I engage actively in the process.
          </p>
          <p>
            Alongside my counselling practice, I have over 15 years' experience
            in managerial roles within education, which has given me insight
            into the pressures of demanding professional environments, including
            stress, burnout and the challenge of maintaining a healthy work–life
            balance.
          </p>
          <p>
            I work with adults from diverse backgrounds and offer therapy in
            English, French, Spanish and Arabic. People come to therapy for many
            different reasons - you may be feeling overwhelmed, anxious, or
            caught in patterns that seem difficult to understand or change.
          </p>
          <p>
            I am a Registered Member of the British Association for Counselling
            & Psychotherapy (MBACP), ensuring I maintain the highest
            professional standards.
          </p>
        </section>

        {/* Specializations */}
        <section className='specializations'>
          <h2 className='section-title text-center'>Areas of Specialization</h2>
          <div className='specializations-grid'>
            <div className='specialization-item card'>
              <h3>Anxiety & Depression</h3>
              <p>
                Supporting individuals with anxiety, depression, and mood
                disorders through psychodynamic understanding and therapeutic
                exploration.
              </p>
            </div>
            <div className='specialization-item card'>
              <h3>Trauma & PTSD</h3>
              <p>
                Compassionate support for those dealing with trauma,
                post-traumatic stress, and the lasting effects of difficult
                experiences.
              </p>
            </div>
            <div className='specialization-item card'>
              <h3>Relationship & Identity Issues</h3>
              <p>
                Helping with relationship difficulties, identity questions,
                sexuality, LGBTQ+ concerns, and cultural identity challenges.
              </p>
            </div>
            <div className='specialization-item card'>
              <h3>Life Transitions & Work Stress</h3>
              <p>
                Support through major life changes, work-related stress,
                burnout, redundancy, and achieving better work-life balance.
              </p>
            </div>
            <div className='specialization-item card'>
              <h3>Neurodiversity & Health Issues</h3>
              <p>
                Understanding support for neurodivergent individuals, ADD/ADHD,
                autism spectrum, and those dealing with chronic health
                conditions.
              </p>
            </div>
            <div className='specialization-item card'>
              <h3>Loss & Bereavement</h3>
              <p>
                Compassionate support through grief, bereavement, pet loss, and
                other significant losses in life.
              </p>
            </div>
          </div>
        </section>

        {/* Approach Section */}
        <section className='approach-section card'>
          <h2>My Therapeutic Approach</h2>
          <div className='approach-methods'>
            <div className='method'>
              <h4>Psychodynamic Therapy</h4>
              <p>
                Understanding how past experiences may influence the way we
                experience ourselves and others today, helping you develop
                deeper self-awareness.
              </p>
            </div>
            <div className='method'>
              <h4>Relational & Collaborative</h4>
              <p>
                An active, engaged therapeutic relationship where we think
                together about what emerges, ensuring you feel heard and
                understood throughout the process.
              </p>
            </div>
            <div className='method'>
              <h4>Multilingual Support</h4>
              <p>
                Therapy available in English, French, Spanish, and Arabic,
                allowing you to express yourself in the language that feels most
                comfortable.
              </p>
            </div>
          </div>
        </section>

        {/* Credentials */}
        <section className='credentials'>
          <h2 className='section-title text-center'>
            Professional Credentials
          </h2>
          <div className='credentials-list'>
            <div className='credential-item'>
              <h4>Registered Member MBACP</h4>
              <p>British Association for Counselling & Psychotherapy</p>
            </div>
            <div className='credential-item'>
              <h4>Psychodynamic Training</h4>
              <p>
                Specialized training in psychodynamic counselling and
                psychotherapy
              </p>
            </div>
            <div className='credential-item'>
              <h4>Multilingual Practice</h4>
              <p>
                Qualified to provide therapy in English, French, Spanish, and
                Arabic
              </p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className='about-cta'>
          <div className='cta-content text-center'>
            <h2>Ready to Start Your Healing Journey?</h2>
            <p>
              I'm here to support you in achieving your mental health goals.
              Contact me today to schedule your initial consultation.
            </p>
            <Link to='/contact' className='btn btn-primary'>
              Schedule Consultation
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;
