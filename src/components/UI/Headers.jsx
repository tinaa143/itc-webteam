import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Headers.css";
import logo from "../../assets/ITClogoWhite.png";
import { navigationLinks } from "../../data/navigationLinks";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <img src={logo} alt="ITC Logo" className="logo" />

      <div className="links">
        {navigationLinks.map((link) => (
          <Link key={link.to} to={link.to}>
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Header;
