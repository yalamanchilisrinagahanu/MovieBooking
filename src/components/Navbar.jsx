import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo">🎬 MovieBuzz</h1>
      <ul className="nav-links">
        <li><Link to="/signup">Signup</Link></li>
        <li><Link to="/login">Login</Link></li>
        <li><Link to="/genre">Genre</Link></li>
        <li><Link to="/language">Language</Link></li>
      </ul>
    </nav>
  );
}