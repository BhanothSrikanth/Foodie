import { Link } from "react-router-dom";
import "./index.css";

const Navbar = () => {
  return (
    <nav className="nav-container">
      <h1 className="logo">FoodieLand</h1>

      <div className="heading-nav-container">
        <Link to="/">Home</Link>
        <Link to="/recipes">Recipes</Link>

        <Link to="/contact">Contact</Link>
        <Link to="/about">About Us</Link>
      </div>

      <div className="image-nav-container">
        <a href="https://facebook.com" target="_blank" rel="noreferrer">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/1/1b/Facebook_icon.svg"
            alt="facebook"
            className="image-size"
          />
        </a>
        <a href="https://instagram.com" target="_blank" rel="noreferrer">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png"
            alt="instagram"
            className="image-size"
          />
        </a>
        <a href="https://twitter.com" target="_blank" rel="noreferrer">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/6/6f/Logo_of_Twitter.svg"
            alt="twitter"
            className="image-size"
          />
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
