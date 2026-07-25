import { useEffect, useState } from "react";
import "../styles/Navbar.css";

function Navbar() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const onScroll = () => {
      let current = "home";

      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (
          window.scrollY >= sectionTop &&
          window.scrollY < sectionTop + sectionHeight
        ) {
          current = section.getAttribute("id");
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="navbar">

      <div className="container nav-container">

        <h2 className="logo">
          NorthPeak<span>Digital</span>
        </h2>

        <nav className={menuOpen ? "nav active" : "nav"}>

          <a
            href="#home"
            className={active === "home" ? "active-link" : ""}
            onClick={() => setMenuOpen(false)}
          >
            Home
          </a>

          <a
            href="#services"
            className={active === "services" ? "active-link" : ""}
            onClick={() => setMenuOpen(false)}
          >
            Services
          </a>

          <a
            href="#pricing"
            className={active === "pricing" ? "active-link" : ""}
            onClick={() => setMenuOpen(false)}
          >
            Pricing
          </a>

          <a
            href="#contact"
            className={active === "contact" ? "active-link" : ""}
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </a>

          {/* Mobile Button */}
          <a
            href="#contact"
            className="cta-btn mobile-btn"
            onClick={() => setMenuOpen(false)}
          >
            Get Started
          </a>

        </nav>

        {/* Desktop Button */}
        <a href="#contact" className="cta-btn desktop-btn">
          Get Started
        </a>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

      </div>

    </header>
  );
}

export default Navbar;