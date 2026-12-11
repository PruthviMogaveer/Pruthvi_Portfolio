import { educations } from "../../constant/constant";

const Education = () => (
  <div className="experience-layout">
    <h2 className="section-heading">Education</h2>
    <ul className="experience-list">
      {educations.map(({ collage, degree, year, score }) => (
        <li key={degree} className="experience-card" data-reveal="education">
          <p className="experience-date">{year}</p>
          <h3>{degree}</h3>
          <p className="experience-meta">{collage} · {score}</p>
        </li>
      ))}
    </ul>
  </div>
);

export default Education;
