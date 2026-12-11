import { useRef, useState } from "react";
import { useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { FiArrowDownRight, FiArrowUpRight, FiDownload, FiGithub, FiLinkedin, FiMail, FiMapPin, FiPause, FiPlay } from "react-icons/fi";
import { profile } from "../../assets";
import resume from "../../assets/PruthviResume.pdf";
import { contactDetail } from "../../constant/constant";

const Hero = () => {
  const orbit = useRef(null);
  const [orbitPaused, setOrbitPaused] = useState(false);
  const { scrollY } = useScroll();
  const orbitTransform = useTransform(scrollY, [0, 620], [
    "translateY(0px) rotate(-12deg)",
    "translateY(-44px) rotate(22deg)",
  ]);
  useMotionValueEvent(orbitTransform, "change", (transform) => {
    if (orbit.current && !orbitPaused) orbit.current.style.transform = transform;
  });

  return (
    <div className="site-shell">
      <div className="hero-layout">
        <div className="hero-copy">
          <p className="hero-location"><FiMapPin aria-hidden="true" /> Bangalore, India</p>
          <h1 id="hero-name">
            <span className="hero-name-line"><span>Pruthvi</span></span>{" "}
            <span className="hero-name-line"><span>Mogaveer<b>.</b></span></span>
          </h1>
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
          <div className="portrait-art">
            <div ref={orbit} className="portrait-orbit" data-paused={orbitPaused} aria-hidden="true">
              <span className="orbit-track orbit-track-inner" />
              <span className="orbit-track orbit-track-outer" />
            </div>
            <img src={profile} alt="Pruthvi Mogaveer" width="820" height="820" />
            <button
              className="icon-button portrait-motion-toggle"
              type="button"
              aria-label={orbitPaused ? "Play portrait animation" : "Pause portrait animation"}
              onClick={() => setOrbitPaused(!orbitPaused)}
            >
              {orbitPaused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
            </button>
          </div>
          <figcaption>
            <div><strong>Software Engineering Manager</strong><span>Trikon Software Labs</span></div>
            <a href="#experience" className="icon-button" aria-label="View professional experience"><FiArrowUpRight aria-hidden="true" /></a>
          </figcaption>
        </figure>
      </div>
    </div>
  );
};

export default Hero;
