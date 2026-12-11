import { FaAws } from "react-icons/fa";
import { FiActivity, FiCode, FiCpu, FiDatabase, FiLink, FiMic, FiPhone, FiRepeat, FiVolume2, FiZap } from "react-icons/fi";
import { SiDrizzle, SiGooglegemini, SiPostman, SiRedux, SiRender, SiStripe, SiVercel, SiWhatsapp } from "react-icons/si";
import {
  frontendSkills, backendSkills, programmingLang, database, otherSkills,
} from "../../../constant/constant";

const isLanguage = ({ id }) => id === "js" || id === "ts";

const skillGroups = [
  ["Programming languages", [
    ...programmingLang,
    ...frontendSkills.filter(isLanguage),
    { desc: "SQL", reactIcon: <FiDatabase /> },
  ]],
  ["Frontend", [
    ...frontendSkills.filter((skill) => !isLanguage(skill)),
    { desc: "Redux", reactIcon: <SiRedux /> },
  ]],
  ["Backend & integrations", [
    ...backendSkills,
    { desc: "REST APIs", reactIcon: <FiCode /> },
    { desc: "WebSockets", reactIcon: <FiZap /> },
    { desc: "Webhooks", reactIcon: <FiLink /> },
    { desc: "Meta WhatsApp Business API", reactIcon: <SiWhatsapp className="text-emerald-600 dark:text-emerald-400" /> },
    { desc: "Plivo", reactIcon: <FiPhone /> },
    { desc: "Stripe", reactIcon: <SiStripe /> },
  ]],
  ["Databases & ORM", [
    ...database,
    { desc: "Neon", reactIcon: <FiDatabase /> },
    { desc: "Drizzle ORM", reactIcon: <SiDrizzle /> },
  ]],
  ["AI & real-time systems", [
    { desc: "Pipecat", reactIcon: <FiActivity /> },
    { desc: "Gemini Live API", reactIcon: <SiGooglegemini /> },
    { desc: "STT", reactIcon: <FiMic /> },
    { desc: "TTS", reactIcon: <FiVolume2 /> },
    { desc: "VAD", reactIcon: <FiActivity /> },
    { desc: "SIP telephony", reactIcon: <FiPhone /> },
    { desc: "Speech-to-speech", reactIcon: <FiRepeat /> },
    { desc: "LLM integration", reactIcon: <FiCpu /> },
  ]],
  ["Cloud & tools", [
    ...otherSkills,
    { desc: "AWS SES, S3 & Lambda", reactIcon: <FaAws className="text-orange-500" /> },
    { desc: "Render", reactIcon: <SiRender /> },
    { desc: "Vercel", reactIcon: <SiVercel /> },
    { desc: "Postman", reactIcon: <SiPostman className="text-orange-500" /> },
  ]],
];

const Skills = () => (
  <div className="experience-layout">
    <h2 className="section-heading">Skills</h2>
    <div className="skill-grid">
      {skillGroups.map(([title, skills]) => (
        <div key={title} className="skill-card" data-reveal="skill">
          <h3>{title}</h3>
          <ul className="skill-list">
            {skills.map(({ desc, icon, reactIcon }) => (
              <li key={desc} className="skill-chip">
                <span className="skill-icon" aria-hidden="true">
                  {reactIcon ?? <img src={icon} alt="" width="16" height="16" loading="lazy" />}
                </span>
                <span>{desc}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </div>
);

export default Skills;
