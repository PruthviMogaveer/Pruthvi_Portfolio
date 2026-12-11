import { educations } from "../../constant/constant";

const Education = () => (
  <div className="experience-layout" data-reveal>
    <h2>Education</h2>
    <ul className="experience-list">
      {educations.map(({ collage, degree, year, score }) => (
        <li key={degree} className="experience-card">
          <p className="experience-date">{year}</p>
          <h3>{degree}</h3>
          <p className="experience-meta">{collage} · {score}</p>
        </li>
      ))}
    </ul>
  </div>
);

export default Education;
