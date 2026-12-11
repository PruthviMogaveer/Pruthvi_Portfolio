import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { projects } from "../../../constant/constant";

const ProjectCard = () => (
  <div className="project-grid">
    {projects.map(({ id, title, desc, poster, tech, github, url }) => (
      <article key={id} className="project-card" data-reveal="project">
        {poster && (
          <div className="project-media">
            <img src={poster} alt="" width="640" height="360" loading="lazy" decoding="async" />
          </div>
        )}
        <div className="project-body">
          <h3>{title}</h3>
          <p>{desc}</p>
          {tech && (
            <ul className="project-tags" aria-label="Technologies">
              {tech.map((item) => <li key={item}>{item}</li>)}
            </ul>
          )}
          <div className="project-links">
            {github && <a href={github} aria-label={`GitHub repository for ${title}`}><FiGithub aria-hidden="true" /> GitHub</a>}
            {url && (
              <a href={url} aria-label={id === "others" ? undefined : `Live demo for ${title}`}>
                {id === "others" ? "More on GitHub" : "Live demo"}<FiArrowUpRight aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </article>
    ))}
  </div>
);

export default ProjectCard;
