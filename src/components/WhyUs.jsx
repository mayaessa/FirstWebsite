import Team from "../assets/team.png";
 function WhyUs() {
  return (
    <section className="why-us" id = "about" data-aos="fade-right">

      <div className="why-header">

        <h2>
          Why Enver Is The
          Best Choice?
        </h2>

        <p>
          Watch this one minute video so you understand
          why you should use our services.
        </p>

      </div>

      <div className="video-container">

        <img
          src={Team}
          alt=""
        />

        <div className="play-btn">
          ▶
        </div>

      </div>

    </section>
  );
}
export default WhyUs;