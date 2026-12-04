import { Link } from "react-router";

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        👟
      </Link>
      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/">Categories</Link>
        </li>
        <li>
          <Link to="/">About Us</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;