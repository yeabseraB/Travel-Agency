import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="navbar">
      <div className="nav-container">
        <h1 className="logo">Ethiotrail</h1>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/destination">Destinations</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/contact">
            <button className="booking">Book Now</button>
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
