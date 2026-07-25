import ScrollTop from "./components/ScrollTop";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import WhyChoose from "./components/WhyChoose";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import Contact from "./components/Contact";
import Footer from "./components/Footer";


import "./styles/Global.css";

function App() {

  return (
    <>
  <Navbar />
  <main>
    <Hero />
    <Services />
    <WhyChoose />
    <Testimonials />
    <Pricing />
    <Contact />
  </main>
  <Footer />
  <ScrollTop />
</>
  );
}

export default App;