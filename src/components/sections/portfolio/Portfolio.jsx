import ProjectCard from "./ProjectCard";

const caseStudies = [
  {
    id: "voice-agent",
    title: "Trikon AI Voice Agent",
    summary: "A platform for building voice agents that handle live customer calls, including interruptions and handoffs to human agents.",
    contribution: "I helped scale the platform and built real-time voice pipelines over WebSockets using Python, Pipecat, and the Gemini Live API. I also worked on call routing, campaign queues, and production monitoring.",
    outcomes: [
      { value: "~1,800", label: "calls per day" },
      { value: "30+", label: "languages supported" },
    ],
  },
  {
    id: "whatsapp-automation",
    title: "WhatsApp Automation",
    summary: "A SaaS platform for managing WhatsApp conversations and broadcast campaigns.",
    contribution: "I co-developed messaging and broadcast workflows with Next.js, Supabase, Meta Business APIs, and Twilio.",
    outcomes: [{ value: "~2,000", label: "messages per day" }],
  },
  {
    id: "digitized-health",
    title: "Digitized Health",
    summary: "A healthcare platform that helps providers coordinate patient referrals.",
    contribution: "I built the React and TypeScript frontend and Xano backend services, then extended the platform with eReferral.",
    outcomes: [{ value: "~75%", label: "of system architecture I designed" }],
  },
  {
    id: "search-assistant",
    title: "Search Assistant",
    summary: "A web platform for people looking to buy a business.",
    contribution: "I delivered the app with React and Xano and integrated Outseta for authentication and payments.",
    technologies: ["React", "Xano", "Outseta"],
  },
  {
    id: "gps-tracking",
    title: "GPS Tracking Prototype",
    summary: "A prototype for viewing live GPS positions on a map.",
    contribution: "I built the map interface in React and connected it to Flespi APIs through a Node.js backend.",
    technologies: ["React", "Node.js", "Flespi"],
  },
];

const Portfolio = () => (
  <div>
    <div className="work-heading" data-reveal>
      <h2 id="work-title">Selected work</h2>
      <p>Product engineering at Trikon Software Labs</p>
    </div>
    <div className="case-grid">
      {caseStudies.map(({ id, title, summary, contribution, outcomes, technologies }, index) => (
        <article
          key={id}
          id={id}
          className="case-study"
          aria-labelledby={`${id}-title`}
          data-reveal={index === 0 ? undefined : index % 2 ? "left" : "right"}
        >
          <div className="case-copy" data-reveal={index === 0 ? "left" : undefined}>
            <h3 id={`${id}-title`}>{title}</h3>
            <p>{summary}</p>
            <p>{contribution}</p>
          </div>
          {outcomes && (
            <dl className="case-outcomes" data-reveal={index === 0 ? "right" : undefined}>
              {outcomes.map(({ value, label }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}
          {technologies && (
            <ul className="project-tags case-technologies" aria-label="Technologies">
              {technologies.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
          )}
        </article>
      ))}
    </div>
    <section id="projects" className="other-projects" aria-labelledby="projects-title">
      <h2 id="projects-title" data-reveal>Other projects</h2>
      <ProjectCard />
    </section>
  </div>
);

export default Portfolio;
