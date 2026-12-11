import {
  frontendSkills, backendSkills, programmingLang, database, otherSkills,
} from "../../../constant/constant";

const skillGroups = [
  ["Programming languages", [...programmingLang.map(({ desc }) => desc), "JavaScript", "TypeScript", "SQL"]],
  ["Frontend", [...frontendSkills.filter(({ id }) => id !== "js" && id !== "ts").map(({ desc }) => desc), "Redux"]],
  ["Backend & integrations", [...backendSkills.map(({ desc }) => desc), "REST APIs", "WebSockets", "Webhooks", "Meta WhatsApp Business API", "Plivo", "Stripe"]],
  ["Databases & ORM", [...database.map(({ desc }) => desc), "Neon", "Drizzle ORM"]],
  ["AI & real-time systems", ["Pipecat", "Gemini Live API", "STT", "TTS", "VAD", "SIP telephony", "Speech-to-speech", "LLM integration"]],
  ["Cloud & tools", [...otherSkills.map(({ desc }) => desc), "AWS SES, S3 & Lambda", "Render", "Vercel", "Postman"]],
];

const Skills = () => (
  <div className="experience-layout">
    <h2 data-reveal="left">Skills</h2>
    <div className="skill-grid">
      {skillGroups.map(([title, skills]) => (
        <div key={title} className="skill-card" data-reveal="right">
          <h3>{title}</h3>
          <ul className="project-tags">
            {skills.map((skill) => <li key={skill}>{skill}</li>)}
          </ul>
        </div>
      ))}
    </div>
  </div>
);

export default Skills;
