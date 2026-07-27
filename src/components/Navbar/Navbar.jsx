import "./Navbar.css";
import fishLogo from "../../assets/images/fish-logo.png";

function Navbar() {
  return (
    <nav className="navbar">
      <a href="#home" className="brand">
        <img src={fishLogo} alt="Nadi Subur" className="logo" />

        <div className="brand-text">
          <h2>NADI SUBUR</h2>
          <span>BananaFloc+</span>
        </div>
      </a>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#product">Product</a></li>
        <li><a href="#guide">Smart Advisor</a></li>
        <li><a href="#dosage">Dosage</a></li>
        <li><a href="#contact">Contact</a></li>
        <li><a href="#user-guide">Guide</a></li>
      </ul>

      <a
        href="https://wa.me/60174466536"
        target="_blank"
        rel="noopener noreferrer"
        className="buy-btn"
      >
        Buy Now
      </a>
    </nav>
  );
}

export default Navbar;