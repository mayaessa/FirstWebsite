import heroImg from "../assets/hero.png";

 function Hero() {
  return (
    <section className="hero " id="hero" data-aos="fade-up">

      <div className="hero-content " >

        <h1>
          Build Your
          <br />
          Awesome
          <br />
          Platform
        </h1>

        <p>
          Enver studio is a digital studio that offers several
          services such as UI/UX Design to developers,
          we will provide the best service for those of you who use our services.
        </p>

        <button className="service-btn">
          Our Services →
        </button>

      </div>

      <div className="hero-image">
        <img src={heroImg} alt="hero" />
      </div>

    </section>
  );
}
export default Hero ;