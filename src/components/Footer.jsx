import "../styles/Footer.css";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="container footer-container">

        <div className="footer-about">
          <h2>NorthPeak Digital</h2>

          <p>
            We build modern, high-performance websites that help businesses
            grow online with exceptional design and development.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#pricing">Pricing</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-social">
          <h3>Follow Us</h3>

          <div className="social-icons">

  <a href="#" aria-label="Facebook">
    <FaFacebookF />
  </a>

  <a href="#" aria-label="Twitter">
    <FaTwitter />
  </a>

  <a href="#" aria-label="LinkedIn">
    <FaLinkedinIn />
  </a>

  <a href="#" aria-label="Instagram">
    <FaInstagram />
  </a>

</div>
        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} NorthPeak Digital. All Rights Reserved.
        </p>

        <p>
          Built for{" "}
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Digital Heroes Training Task
          </a>
        </p>

      </div>

    </footer>
  );
}

export default Footer;