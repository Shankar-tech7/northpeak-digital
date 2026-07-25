import "../styles/Services.css";
import {
  FaLaptopCode,
  FaPalette,
  FaSearch,
  FaRocket,
  FaShoppingCart,
  FaTools,
} from "react-icons/fa";

const services = [
  {
    icon: <FaLaptopCode />,
    title: "Web Development",
    desc: "Modern, scalable and lightning-fast websites built using the latest technologies.",
  },
  {
    icon: <FaPalette />,
    title: "UI / UX Design",
    desc: "Beautiful interfaces designed to improve user experience and conversions.",
  },
  {
    icon: <FaSearch />,
    title: "SEO Optimization",
    desc: "Improve rankings and drive organic traffic with technical SEO best practices.",
  },
  {
    icon: <FaShoppingCart />,
    title: "E-Commerce",
    desc: "Complete online stores with secure payments and smooth shopping experiences.",
  },
  {
    icon: <FaRocket />,
    title: "Performance",
    desc: "Speed optimization for excellent Core Web Vitals and Lighthouse scores.",
  },
  {
    icon: <FaTools />,
    title: "Maintenance",
    desc: "Continuous updates, monitoring and technical support for your business.",
  },
];

function Services() {
  return (
    <section className="services reveal" id="services">
      <div className="container">

        <div className="section-title">
          <span>Our Services</span>

          <h2>Everything You Need To Grow Online</h2>

          <p>
            We combine design, development and digital strategy to build
            websites that attract visitors and convert them into customers.
          </p>
        </div>

        <div className="services-grid">

          {services.map((service, index) => (
            <div className="service-card" key={index}>

              <div className="icon">
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p>{service.desc}</p>

              <a href="#contact">
                Learn More →
              </a>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Services;