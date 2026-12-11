import { FiChevronDown } from "react-icons/fi";
import { experiences } from "../../../constant/constant";

const Experience = () => (
  <div className="experience-layout">
    <div className="section-heading">
      <h2 id="experience-title">Experience</h2>
      <p className="experience-company">Trikon Software Labs</p>
      <p className="experience-meta">Mangalore, India · Oct 2024 – Present</p>
    </div>
    <ol className="experience-list">
      {experiences.map(({ id, role, duration, highlights, points }) => (
        <li key={id} className="experience-card" data-reveal="experience">
          <p className="experience-date">{duration}</p>
          <h3>{role}</h3>
          <ul>
            {highlights.map((point) => <li key={point}>{point}</li>)}
          </ul>
          <details>
            <summary>More about this role <FiChevronDown aria-hidden="true" /></summary>
            <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>
          </details>
        </li>
      ))}
    </ol>
  </div>
);

export default Experience;
