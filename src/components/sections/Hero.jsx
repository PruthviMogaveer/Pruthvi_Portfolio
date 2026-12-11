import { FiArrowDownRight, FiArrowUpRight, FiDownload, FiGithub, FiLinkedin, FiMail, FiMapPin } from "react-icons/fi";
import { profile } from "../../assets";
import resume from "../../assets/PruthviResume.pdf";
import { contactDetail } from "../../constant/constant";

const Hero = () => (
  <div className="site-shell">
    <div className="hero-layout">
      <div className="hero-copy">
        <p className="hero-location"><FiMapPin aria-hidden="true" /> Bangalore, India</p>
        <h1 id="hero-name">Pruthvi<br />Mogaveer<span>.</span></h1>
        <p className="hero-role">Software Engineer <span>·</span> Full-stack & voice AI</p>
        <p className="hero-description">
          I lead engineering at Trikon Software Labs, where I build backend services,
          voice agents, and the products that run on them.
        </p>
        <div className="hero-actions">
          <a className="site-button site-button-primary" href="#portfolio">View work <FiArrowDownRight aria-hidden="true" /></a>
          <a className="site-button" href={resume} download="Pruthvi_Mogaveer_Resume.pdf">Download resume <FiDownload aria-hidden="true" /></a>
        </div>
        <div className="hero-links">
          <a href="https://github.com/PruthviMogaveer"><FiGithub aria-hidden="true" /> GitHub</a>
          <a href="https://www.linkedin.com/in/pruthvi-mogaveer/"><FiLinkedin aria-hidden="true" /> LinkedIn</a>
          <a href={`mailto:${contactDetail.email}`}><FiMail aria-hidden="true" /> Email</a>
        </div>
      </div>
      <figure className="hero-portrait">
        <img src={profile} alt="Pruthvi Mogaveer" width="820" height="820" />
        <figcaption>
          <div><strong>Software Engineering Manager</strong><span>Trikon Software Labs</span></div>
          <a href="#experience" className="icon-button" aria-label="View professional experience"><FiArrowUpRight aria-hidden="true" /></a>
        </figcaption>
      </figure>
    </div>
  </div>
);

export default Hero;
