import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhyUs from "./components/WhyUs";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AOS from "aos";
import "aos/dist/aos.css";
import "./App.css";
import { useEffect } from "react";

function App() {
   useEffect(() => {
    AOS.init({
  duration: 1500,
  once: false,
  offset: 120,
});
  }, []);
  return (
    <>
      <Navbar />
      <Hero />
      <WhyUs />
      <Services />
      <Portfolio />
      <Contact />
      <Footer />
    </>
  );
}

export default App;