import "./footer.css";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const socialLinks = [
  {
    name: "Instagram",
    handle: "@tech.iitb",
    href: "https://www.instagram.com/tech.iitb",
    Icon: FaInstagram,
  },
  {
    name: "Facebook",
    handle: "tech.iitb",
    href: "https://www.facebook.com/tech.iitb",
    Icon: FaFacebookF,
  },
  {
    name: "Twitter",
    handle: "@tech_iitb",
    href: "https://twitter.com/tech_iitb",
    Icon: FaTwitter,
  },
];

const Footer = () => {
  return (
    <footer>
      <div className="footer-bottom">
        <p>&copy; ITC IIT Bombay</p>

        <div className="footer-socials" aria-label="ITC social media links">
          {socialLinks.map(({ name, handle, href, Icon }) => (
            <a
              key={name}
              className="footer-social-link"
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={`Visit ITC on ${name}`}
            >
              <Icon />
              <span className="footer-social-label">{`${name} ${handle}`}</span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
