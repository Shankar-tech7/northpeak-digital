import "../styles/Testimonials.css";
import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "Sarah Johnson",
    company: "Bloom Agency",
    review:
      "NorthPeak Digital completely transformed our online presence. The website is beautiful, fast and converts visitors into customers.",
  },
  {
    name: "David Wilson",
    company: "TechNova",
    review:
      "Professional team, excellent communication and outstanding quality. We saw a huge increase in customer engagement.",
  },
  {
    name: "Emily Carter",
    company: "Bright Studio",
    review:
      "The best web development experience we've ever had. Everything was delivered on time with exceptional quality.",
  },
];

function Testimonials() {
  return (
    <section className="testimonials reveal" id="testimonials">
      <div className="container">

        <div className="section-title">
          <span>Testimonials</span>

          <h2>What Our Clients Say</h2>

          <p>
            Hundreds of businesses trust NorthPeak Digital to build modern,
            high-performing websites.
          </p>
        </div>

        <div className="testimonial-grid">

          {testimonials.map((item, index) => (
            <div className="testimonial-card" key={index}>

              <div className="stars">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>

              <p className="review">
                "{item.review}"
              </p>

              <div className="client">

                <div className="avatar">
                  {item.name.charAt(0)}
                </div>

                <div>
                  <h4>{item.name}</h4>
                  <span>{item.company}</span>
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Testimonials;