import logo from "../assets/Logo.png";
function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo"> <img src = {logo}/>Enver</div>

      <ul className="nav-links">
        <li> <a href = "#hero">Home</a></li>
        <li> <a href = "#services">Services</a></li>
        <li> <a href = "#about">AboutUs</a></li>
        <li><a href = "#contact">Contact</a></li>
      </ul>

      <button className="contact-btn">
        Contact us
      </button>
    </nav>
  );
}
export default Navbar;