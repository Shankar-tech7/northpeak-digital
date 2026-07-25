import "./../styles/Hero.css";

function Hero() {
  return (
    <section className="hero reveal" id="home">
        <div className="circle circle1"></div>
<div className="circle circle2"></div>
<div className="circle circle3"></div>
      <div className="container hero-container">

        <div className="hero-content">

          <span className="tag">
            🚀 Trusted by Growing Businesses
          </span>

          <h1>
            Building High-Performance
            <span> Websites </span>
            That Grow Modern Businesses
          </h1>

          <p>
            NorthPeak Digital helps startups and companies create responsive,
            fast and conversion-focused websites that leave a lasting
            impression.
          </p>

          <div className="hero-buttons">
            <a href="#contact" className="primary-btn">
              Start Your Project
            </a>

            <a href="#services" className="secondary-btn">
              View Services
            </a>
          </div>

          <div className="stats">

            <div className="stat-card">
    <span>120+</span>
    <p>Projects</p>
</div>

<div className="stat-card">
    <span>98%</span>
    <p>Satisfaction</p>
</div>

<div className="stat-card">
    <span>24/7</span>
    <p>Support</p>
</div>

          </div>

        </div>

        <div className="hero-image">

          <div className="dashboard">

  <div className="card large">

    <div className="dashboard-header">
      <p className="card-title">Monthly Revenue</p>
      <span>+18%</span>
    </div>

    <div className="graph">

      <div className="bar b1"></div>
      <div className="bar b2"></div>
      <div className="bar b3"></div>
      <div className="bar b4"></div>
      <div className="bar b5"></div>
      <div className="bar b6"></div>
      <div className="bar b7"></div>

    </div>

  </div>

  <div className="small-cards">

    <div className="card">
      <p className="card-title">Visitors</p>
      <span>18.2K</span>
    </div>

    <div className="card">
      <p className="card-title">SEO Score</p>
      <span>98%</span>
    </div>

  </div>

</div>

        </div>

      </div>
    </section>
  );
}

export default Hero;