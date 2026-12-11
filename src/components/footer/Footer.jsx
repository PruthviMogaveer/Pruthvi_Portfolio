import { FiArrowUpRight } from "react-icons/fi";
import { footerItems, contactDetail } from "../../constant/constant";

const socialLinks = [
  ["GitHub", "https://github.com/PruthviMogaveer"],
  ["LinkedIn", "https://www.linkedin.com/in/pruthvi-mogaveer/"],
  ["Instagram", "https://www.instagram.com/pruthvi__18/"],
];

const Footer = () => (
  <footer className="site-footer">
    <div className="site-shell">
      <div className="footer-grid">
        <div>
          <a href="#home" className="site-brand"><span aria-hidden="true">PM</span> Pruthvi Mogaveer</a>
          <div className="hero-links">
            {socialLinks.map(([label, href]) => (
              <a key={label} href={href}>{label}<FiArrowUpRight aria-hidden="true" /></a>
            ))}
          </div>
        </div>
        <nav aria-label="Footer navigation">
          <h2>Quick links</h2>
          <ul>{footerItems.map(({ id, name }) => <li key={id}><a href={`#${id}`}>{name}</a></li>)}</ul>
        </nav>
        <div>
          <h2>Get in touch</h2>
          <ul>
            <li><a href={`mailto:${contactDetail.email}`}>{contactDetail.email}</a></li>
            <li><a href={`tel:${contactDetail.phone}`}>{contactDetail.phone}</a></li>
            <li>{contactDetail.location}</li>
          </ul>
        </div>
      </div>
      <p className="footer-legal">© {new Date().getFullYear()} Pruthvi Mogaveer. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
