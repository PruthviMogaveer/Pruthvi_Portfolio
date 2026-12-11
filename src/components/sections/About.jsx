import { FiDownload } from "react-icons/fi";
import resume from "../../assets/PruthviResume.pdf";

const About = () => (
  <div className="about-layout">
    <div className="section-heading">
      <h2>About me</h2>
      <a className="site-button mt-5" href={resume} download="Pruthvi_Mogaveer_Resume.pdf">
        Download resume <FiDownload aria-hidden="true" />
      </a>
    </div>
    <div className="about-copy" data-reveal="about">
      <p>I’m a software engineer with over two years of experience building full-stack web applications, backend services, and real-time AI systems.</p>
      <p>My work spans web and mobile development, REST APIs, database design, cloud deployment, integrations, and production debugging for SaaS and enterprise applications. I work with JavaScript, TypeScript, React, Next.js, Node.js, Python, and PostgreSQL.</p>
      <p>I speak English, Hindi, Kannada, and Marathi. Outside work, I enjoy traveling, listening to music, and cooking.</p>
    </div>
  </div>
);

export default About;
