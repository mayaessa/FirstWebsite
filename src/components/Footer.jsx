import logo from "../assets/Logo.png";

function Footer() {
  return (
    <footer className="footer" data-aos="fade-up">

      <div className="logo">
        <img src={logo}/>
        Enver
      </div>

      <div className="footer-links">
        <a href="#">Support</a>
        <a href="#">Privacy Policy</a>
        <a href="#">Terms and Conditions</a>
      </div>

      <p>
        © 2020 Enver. All Right Reserved
      </p>

    </footer>
  );
}
export default Footer;