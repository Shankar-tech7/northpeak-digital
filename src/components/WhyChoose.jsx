import "../styles/WhyChoose.css";
import { FaCheckCircle } from "react-icons/fa";

function WhyChoose() {
  return (
    <section className="why" id="about">
      <div className="container why-container">

        <div className="why-left">

          <span className="section-tag">
            Why NorthPeak
          </span>

          <h2>
            Your Growth Partner, Not Just Another Agency
          </h2>

          <p>
            We combine strategy, modern design, and cutting-edge
            development to create websites that are beautiful,
            lightning fast, and focused on generating results.
          </p>

          <div className="features">

            <div className="feature">
              <FaCheckCircle />
              <span>Responsive on every device</span>
            </div>

            <div className="feature">
              <FaCheckCircle />
              <span>SEO-friendly development</span>
            </div>

            <div className="feature">
              <FaCheckCircle />
              <span>Performance optimized</span>
            </div>

            <div className="feature">
              <FaCheckCircle />
              <span>Secure & scalable architecture</span>
            </div>

          </div>

        </div>

        <div className="why-right">

          <div className="stat-card">
            <h3>120+</h3>
            <p>Projects Delivered</p>
          </div>

          <div className="stat-card">
            <h3>98%</h3>
            <p>Client Satisfaction</p>
          </div>

          <div className="stat-card">
            <h3>5+</h3>
            <p>Years Experience</p>
          </div>

          <div className="stat-card">
            <h3>24/7</h3>
            <p>Support</p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default WhyChoose;