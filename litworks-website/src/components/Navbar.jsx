import logo from "../assets/logo-white.png";
import { Link } from "react-router-dom";


export default function Navbar() {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        padding: "18px 60px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "#000",
        borderBottom: "1px solid #1a1a1a",
        zIndex: 1000,
      }}
    >
      {/* Logo */}
      <a href="#home">
        <img
          src={logo}
          alt="LitWorks Logo"
          style={{ height: "38px", cursor: "pointer" }}
        />
      </a>

      {/* Menu */}
  <div style={{ display: "flex", gap: "36px" }}>
  <Link to="/" style={linkStyle}>Home</Link>
  <Link to="/portfolio" style={linkStyle}>Portfolio</Link>
  <Link to="/pricing" style={linkStyle}>Pricing</Link>
  <Link to="/about" style={linkStyle}>About</Link>
  <Link to="/contact" style={linkStyle}>Contact</Link>
</div>


    </nav>
  );
}

const linkStyle = {
  color: "#fff",
  textDecoration: "none",
  fontSize: "13px",
  letterSpacing: "1.5px",
  opacity: 0.85,
};
