import {
  htmlIcon,
  bootstrapIcon,
  cssIcon,
  jsIcon,
  reactIcon,
  tailwindIcon,
  javaIcon,
  pythonIcon,
  vbIcon,
  cIcon,
  phpIcon,
  mysqlIcon,
  postgresIcon,
  gitIcon,
  appwriteIcon,
  blogsPoster,
  passwordGeneratorPoster,
  fightingGamePoster,
  fushionShoesPoster,
  movieSitePoster,
  weatherAppPoster,
  othersPoster,
} from "../assets";

import {
  SiTypescript,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiSupabase,
  SiMongodb,
  SiGooglecloud,
  SiTwilio,
} from "react-icons/si";

import { FaAws } from "react-icons/fa";

import { TbBrandReactNative } from "react-icons/tb";
import { BsDatabaseFillGear } from "react-icons/bs";

// Contact
const contactDetail = {
  phone: "+91 7892251871",
  email: "pruthvimogaveer18@gmail.com",
  location: "Bangalore, Karnataka",
};

// Nav items
const navItems = [
  { id: "portfolio", name: "Work" },
  { id: "experience", name: "Experience" },
  { id: "about", name: "About" },
  { id: "contact-me", name: "Contact" },
];

// Footer items
const footerItems = [
  ...navItems,
  { id: "skills", name: "Skills" },
  { id: "education", name: "Education" },
];

// Education
const educations = [
  {
    collage: "CMR Institute of Technology, Bangalore",
    degree: "Master of Computer Applications (MCA)",
    year: "2021 - 2023",
    score: "8.5 CGPA",
  },
  {
    collage: "Milagres College, Kallianpur, Udupi",
    degree: "Bachelor of Computer Applications (BCA)",
    year: "2018 - 2021",
    score: "79.15%",
  },
];

// Experiences
const experiences = [
  {
    id: "engineering-manager",
    role: "Software Engineering Manager",
    duration: "Jul 2026 – Present",
    highlights: [
      "Helped scale Trikon AI Voice Agent to approximately 1,800 calls per day through backend services, real-time voice processing, and telephony integrations.",
      "Led and mentored 5–8 engineers while contributing to architecture, sprint planning, and technical delivery.",
    ],
    points: [
      "Built full-stack features and database-backed REST APIs with React, Node.js, TypeScript, and PostgreSQL.",
      "Built Python, Pipecat, and Gemini Live API voice pipelines over WebSockets, supporting 30+ languages, voice activity detection, interruptions, and human call transfers.",
      "Integrated CRM and WhatsApp workflows into live calls. Implemented outbound campaigns, queues, concurrency controls, retries, webhooks, and call analytics.",
      "Contributed to Pipecat Cloud deployment and a Neon-to-Supabase migration. Investigated production failures across backend, AI, and telephony services.",
      "Built features for a WhatsApp Automation SaaS processing approximately 2,000 messages per day, using Next.js, Supabase, and Meta Business APIs.",
    ],
  },
  {
    id: "lead-engineer",
    role: "Lead Software Engineer",
    duration: "Nov 2025 – Jul 2026",
    highlights: [
      "Co-developed Trikon AI Voice Agent, a platform with a no-code agent builder. Built self-hosted WebSocket infrastructure and speech pipelines with under 700 ms end-to-end response latency.",
      "Co-developed WhatsApp messaging and broadcast workflows using Next.js, Supabase, Meta Business APIs, and Twilio.",
    ],
    points: [
      "Co-developed the frontend of EMAS, an Expo mobile sales app extending an ERP system, with Gemini-powered OCR for cheques and documents.",
      "Extended Digitized Health with eReferral functionality for patient referrals and healthcare coordination.",
    ],
  },
  {
    id: "software-engineer",
    role: "Software Engineer",
    duration: "Oct 2024 – Nov 2025",
    highlights: [
      "Designed approximately 75% of the architecture for Digitized Health. Built its React, TypeScript, and Tailwind CSS frontend and Xano backend services.",
      "Built the Brickloop web app, contributed to its Expo mobile app, integrated Supabase, and implemented Gemini-powered video progress summaries.",
    ],
    points: [
      "Integrated Stripe and Mailgun, and built inbound email processing with AWS SES, S3, and Lambda before migration to Google Cloud.",
      "Delivered Search Assistant using React, Xano, and Outseta for authentication and payments, and built and deployed additional responsive production sites.",
      "Prototyped GPS tracking with React, Node.js, and Flespi APIs for live map visualization. Built Tender Library services in Xano to process Find-a-Tender procurement notices.",
    ],
  },
];

// Skills
const frontendSkills = [
  {
    id: "react",
    desc: "React.js",
    icon: reactIcon,
    color: "border-indigo-400",
  },
  {
    id: "nextjs",
    desc: "Next.js",
    reactIcon: <SiNextdotjs size={30} className="text-black dark:text-white" />,
    color: "border-gray-500",
  },
  {
    id: "reactnative",
    desc: "React Native (Expo)",
    reactIcon: <TbBrandReactNative size={30} className="text-blue-500" />,
    color: "border-blue-500",
  },
  { id: "js", desc: "JavaScript", icon: jsIcon, color: "border-yellow-400" },
  {
    id: "ts",
    desc: "TypeScript",
    reactIcon: <SiTypescript size={30} className="text-blue-600" />,
    color: "border-blue-600",
  },
  { id: "html", desc: "HTML", icon: htmlIcon, color: "border-orange-400" },
  { id: "css", desc: "CSS", icon: cssIcon, color: "border-blue-600" },
  {
    id: "tailwindcss",
    desc: "Tailwind CSS",
    icon: tailwindIcon,
    color: "border-sky-400",
  },
  {
    id: "bootstrap",
    desc: "Bootstrap",
    icon: bootstrapIcon,
    color: "border-primary",
  },
];

const backendSkills = [
  {
    id: "nodejs",
    desc: "Node.js",
    reactIcon: <SiNodedotjs size={30} className="text-green-500" />,
    color: "border-green-500",
  },
  {
    id: "expressjs",
    desc: "Express.js",
    reactIcon: (
      <SiExpress size={30} className="text-gray-600 dark:text-gray-300" />
    ),
    color: "border-gray-600",
  },
  {
    id: "supabase",
    desc: "Supabase",
    reactIcon: <SiSupabase size={30} className="text-emerald-500" />,
    color: "border-emerald-500",
  },
  {
    id: "xano",
    desc: "Xano",
    reactIcon: <BsDatabaseFillGear size={30} className="text-blue-500" />,
    color: "border-blue-500",
  },
  {
    id: "appwrite",
    desc: "Appwrite",
    icon: appwriteIcon,
    color: "border-pink-500",
  },
];

const programmingLang = [
  { id: "java", desc: "Java", icon: javaIcon, color: "border-red-400" },
  { id: "python", desc: "Python", icon: pythonIcon, color: "border-green-600" },
  { id: "c", desc: "C", icon: cIcon, color: "border-blue-800" },
  { id: "vb.net", desc: "VB.Net", icon: vbIcon, color: "border-indigo-900" },
  { id: "php", desc: "PHP", icon: phpIcon, color: "border-slate-500" },
];

const database = [
  {
    id: "mongodb",
    desc: "MongoDB",
    reactIcon: <SiMongodb size={30} className="text-green-600" />,
    color: "border-green-600",
  },
  { id: "mysql", desc: "MySQL", icon: mysqlIcon, color: "border-yellow-300" },
  {
    id: "postgresql",
    desc: "PostgreSQL",
    icon: postgresIcon,
    color: "border-blue-400",
  },
];

const otherSkills = [
  { id: "git", desc: "Git/GitHub", icon: gitIcon, color: "border-red-800" },
  {
    id: "aws",
    desc: "AWS",
    reactIcon: <FaAws size={30} className="text-orange-500" />,
    color: "border-orange-500",
  },
  {
    id: "gcp",
    desc: "Google Cloud",
    reactIcon: <SiGooglecloud size={30} className="text-blue-500" />,
    color: "border-blue-500",
  },
  {
    id: "twilio",
    desc: "Twilio",
    reactIcon: <SiTwilio size={30} className="text-red-500" />,
    color: "border-red-500",
  },
];

// Projects
const projects = [
  {
    id: "blogs",
    title: "Blogs Platform",
    desc: "A blogging platform with user authentication and support for creating, editing, and managing posts.",
    tech: ["React", "Redux", "Appwrite", "TinyMCE"],
    github: "https://github.com/PruthviMogaveer/BLOGS",
    poster: blogsPoster,
    url: "https://blogs-pi-two.vercel.app/",
  },
  {
    id: "ueb",
    title: "UEB – Udupi Electricity Board",
    desc: "Web application for electricity connection requests, billing management, and customer complaints.",
    tech: ["ASP.NET", "MySQL"],
    github: "https://github.com/PruthviMogaveer/UEB-Udupi-Electricity-Board-",
  },
  {
    id: "passwordGenerator",
    title: "Password Generator",
    desc: "Explore our Password Generator and Saver website, where you can effortlessly generate strong, secure passwords and conveniently save them for future use. ",
    poster: passwordGeneratorPoster,
    url: "https://password-generator-and-saver.vercel.app/",
  },
  {
    id: "fusionShoes",
    title: "Fusion Shoes",
    desc: "Fusion Shoes serves as the landing page for a prominent shoe company, Developed using React.js and Tailwind CSS, this static frontend page beautifully showcases the brand's offerings.",
    poster: fushionShoesPoster,
    url: "https://fusion-shoes-landing-page.vercel.app/",
  },
  {
    id: "moviesite",
    title: "Movie Site",
    desc: "Explore a world of cinematic wonders on our movie site, crafted with JavaScript and enriched by a free movie API. Dive into an extensive collection.",
    poster: movieSitePoster,
    url: "https://movie-site-pearl.vercel.app/",
  },
  {
    id: "weatherApp",
    title: "Weather App",
    desc: "Experience weather updates at your fingertips with our JavaScript-powered Weather App site, utilizing the OpenWeather free API.",
    poster: weatherAppPoster,
    url: "https://weather-app-chi-six-66.vercel.app/",
  },
  {
    id: "fightingGame",
    title: "Fighting Game",
    desc: "Enjoy the Fighting Game created using javascript where you can attack or heal using simple keyboard controls. Dive into the action and experience strategic combat at your fingertips!",
    poster: fightingGamePoster,
    url: "https://fighiting-game.vercel.app/",
  },
  {
    id: "others",
    title: "Others",
    desc: "Explore many other projects on github.",
    poster: othersPoster,
    url: "https://github.com/PruthviMogaveer?tab=repositories",
  },
];

export {
  navItems,
  footerItems,
  experiences,
  educations,
  frontendSkills,
  backendSkills,
  programmingLang,
  database,
  otherSkills,
  projects,
  contactDetail,
};
