import "../styles/Pricing.css";
import { FaCheck } from "react-icons/fa";

const plans = [
  {
    name: "Starter",
    price: "$299",
    desc: "Perfect for startups and personal brands.",
    features: [
      "Responsive Website",
      "5 Pages",
      "Basic SEO",
      "Contact Form",
      "1 Month Support",
    ],
    popular: false,
  },
  {
    name: "Professional",
    price: "$699",
    desc: "Best choice for growing businesses.",
    features: [
      "Up to 12 Pages",
      "Premium UI/UX",
      "Advanced SEO",
      "Performance Optimization",
      "3 Months Support",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "$1499",
    desc: "Complete solution for large businesses.",
    features: [
      "Unlimited Pages",
      "Custom Dashboard",
      "API Integration",
      "Priority Support",
      "Maintenance Included",
    ],
    popular: false,
  },
];

function Pricing() {
  return (
    <section className="pricing reveal" id="pricing">
      <div className="container">

        <div className="section-title">
          <span>Pricing</span>
          <h2>Simple Pricing Plans</h2>
          <p>
            Flexible pricing designed to suit businesses of every size.
          </p>
        </div>

        <div className="pricing-grid">

          {plans.map((plan, index) => (
            <div
              className={`price-card ${plan.popular ? "popular" : ""}`}
              key={index}
            >

              {plan.popular && (
                <div className="badge">
                  Most Popular
                </div>
              )}

              <h3>{plan.name}</h3>

              <div className="price">
                {plan.price}
              </div>

              <p>{plan.desc}</p>

              <ul>
                {plan.features.map((item, i) => (
                  <li key={i}>
                    <FaCheck />
                    {item}
                  </li>
                ))}
              </ul>

              <a href="#contact" className="price-btn">
                Choose Plan
              </a>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Pricing;