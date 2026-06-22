import p1 from "../assets/p1.png";
import p2 from "../assets/p2.png";
import p3 from "../assets/p3.png";

 function Portfolio() {
  return (
    <section className="portfolio" data-aos="zoom-in">

      <h2>Our Awesome Portfolio</h2>

      <div className="portfolio-grid">
         <img className="card1" src={p1} alt="" />
         <img className="card2" src={p2} alt="" />
         <img className="card3" src={p3} alt="" />
      </div>

    </section>
  );
}
export default Portfolio;