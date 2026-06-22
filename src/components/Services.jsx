import {
  FaCode,
  FaPaintBrush,
  FaPalette,
  FaVideo,
  FaCamera,
  FaFilm
} from "react-icons/fa";

const services = [
  {
    icon: <FaCode />,
    title: "Development",
    color: "#5454D4"
  },
  {
    icon: <FaPaintBrush />,
    title: "UI/UX Designer",
    color: "#FF6B6B"
  },
  {
    icon: <FaPalette />,
    title: "Graphic Designer",
    color: "#52FFE0"
  },
  {
    icon: <FaVideo />,
    title: "Motion Graphic",
    color: "#FFB545"
  },
  {
    icon: <FaCamera />,
    title: "Photography",
    color: "#FF6B6B"
  },
  {
    icon: <FaFilm />,
    title: "Videography",
    color: "#5454D4"
  }
];

 function Services() {
 return (
    <section className="services" id = "services"  data-aos="fade-up">
      <h2>Our Services</h2>

      <div className="service-grid">
        {services.map((s, i,color) => (
          <div className="service-card" key={i}
           data-aos="fade-up"
           data-aos-delay={i * 150}
          >
            <div className="icon"  style={{ color: s.color }}>{s.icon}</div>
            <h3>{s.title}</h3>
            <p>We provide high quality service for your business.</p>
          </div>
        ))}
      </div>
    </section>
 );
}
export default Services;