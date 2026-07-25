import "../styles/Contact.css";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container">

        <div className="section-title">
          <span>Contact Us</span>

          <h2>Let's Build Something Amazing</h2>

          <p>
            Ready to grow your business? Get in touch with us today and let's
            discuss your next project.
          </p>
        </div>

        <div className="contact-wrapper">

          <div className="contact-info">

            <div className="info-box">
              <FaEnvelope />
              <div>
                <h4>Email</h4>
                <p>hello@northpeakdigital.com</p>
              </div>
            </div>

            <div className="info-box">
              <FaPhoneAlt />
              <div>
                <h4>Phone</h4>
                <p>+1 (555) 123-4567</p>
              </div>
            </div>

            <div className="info-box">
              <FaMapMarkerAlt />
              <div>
                <h4>Location</h4>
                <p>New York, USA</p>
              </div>
            </div>

          </div>

          <form className="contact-form">

            <input
              type="text"
              placeholder="Full Name"
              required
            />

            <input
              type="email"
              placeholder="Email Address"
              required
            />

            <input
              type="text"
              placeholder="Subject"
            />

            <textarea
              rows="6"
              placeholder="Tell us about your project..."
              required
            ></textarea>

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}

export default Contact;