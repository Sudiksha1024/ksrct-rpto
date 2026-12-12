
import React from 'react';
import '../styles/rpto-home.css';

export default function HelpDesk() {
  return (
    <section id="help-desk" className="rpto-help-section">
      <div className="container">

        <div className="rpto-help-heading">
          <h2>Help Desk</h2>
          <p>
            Have questions about our training programs or enrolment?
            Contact our RPTO team.
          </p>
        </div>

        <div className="rpto-help-layout">

          {/* Left Side - Callback Form */}
          <div className="rpto-help-form">
            <h3>Need a hand?</h3>

            <p className="rpto-help-subtitle">
              Send Request for Call Back
            </p>

            <form>
              <div className="rpto-form-group">
                <label htmlFor="help-name">Your Name</label>
                <input
                  id="help-name"
                  type="text"
                  placeholder="Enter your name"
                />
              </div>

              <div className="rpto-form-group">
                <label htmlFor="help-email">Your Email</label>
                <input
                  id="help-email"
                  type="email"
                  placeholder="Enter your email"
                />
              </div>

              <div className="rpto-form-group">
                <label htmlFor="help-phone">Your Phone</label>
                <input
                  id="help-phone"
                  type="tel"
                  placeholder="Enter your phone number"
                />
              </div>

              <div className="rpto-form-group">
                <label htmlFor="help-course">Select Course</label>
                <select id="help-course" defaultValue="">
                  <option value="" disabled>
                    Select your course
                  </option>
                  <option value="Small Category">
                    Small Category
                  </option>
                  <option value="Medium Category">
                    Medium Category
                  </option>
                  <option value="Small + Medium Category">
                    Small + Medium Category
                  </option>
                </select>
              </div>

              <div className="rpto-form-group">
                <label htmlFor="help-location">Your Location</label>
                <input
                  id="help-location"
                  type="text"
                  placeholder="Example: Chennai, Coimbatore"
                />
              </div>

              <div className="rpto-form-group">
                <label htmlFor="help-message">Your Message</label>
                <textarea
                  id="help-message"
                  rows="4"
                  placeholder="Write your enquiry here..."
                />
              </div>

              <button
                type="button"
                className="rpto-help-submit"
                disabled
                title="Google Forms integration will be added later"
              >
                Submission Setup Pending
              </button>
            </form>
          </div>

          {/* Right Side - Contact Information */}
          <div className="rpto-help-contact">
            <span className="rpto-contact-label">
              CONTACT OUR TEAM
            </span>

            <h3>We're Here to Help!</h3>

            <p>
              For enquiries regarding drone training, eligibility,
              course details and enrolment, get in touch with our RPTO team.
            </p>

            <div className="rpto-contact-item">
              <span className="rpto-contact-icon">⌂</span>
              <div>
                <h4>Organisation</h4>
                <p>5 TN Air Sqn Tech NCC, Salem</p>
              </div>
            </div>

            <div className="rpto-contact-item">
              <span className="rpto-contact-icon">▣</span>
              <div>
                <h4>Institution</h4>
                <p>K.S. Rangasamy College of Technology</p>
              </div>
            </div>

            <div className="rpto-contact-item">
              <span className="rpto-contact-icon">⌖</span>
              <div>
                <h4>Location</h4>
                <p>Tiruchengode, Namakkal, Tamil Nadu</p>
              </div>
            </div>

            <div className="rpto-contact-item">
              <span className="rpto-contact-icon">✉</span>
              <div>
                <h4>Email Address</h4>
                <a href="mailto:airnccksrct@gmail.com">
                  airnccksrct@gmail.com
                </a>
              </div>
            </div>

            <a
              href="mailto:airnccksrct@gmail.com?subject=RPTO%20Enquiry"
              className="rpto-contact-button"
            >
              Email RPTO Team →
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
