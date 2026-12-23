import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/services">Services</Link>
      <Link to="/gallery">Gallery</Link>
      <Link to="/contact">Contact</Link>
      <Link to="/registration">Registration</Link>

    </nav>
  );
}

export default Navbar;