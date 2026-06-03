
import { useState } from "react";
import { Link } from "react-router-dom";


function Navbar() {

  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav>
  <h2>Breads Bakery</h2>

  <button
    className="menu-btn"
    onClick={() => setIsOpen(!isOpen)}
  >
    {isOpen ? "✕" : "☰"}
  </button>

  <ul className={isOpen ? "nav-links active" : "nav-links"}>
    <li>
      <Link to="/">Home</Link>
    </li>

    <li>
      <Link to="/about">About</Link>
    </li>

    <li>
      <Link to="/products">Products</Link>
    </li>

    <li>
      <Link to="/contact">Contact</Link>
    </li>
  </ul>
</nav>
  );
}

export default Navbar;