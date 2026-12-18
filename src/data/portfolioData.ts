export interface Project {
  num: string;
  title: string;
  role: string;
  desc: string;
  stack: string[];
  url?: string;
  status: string;
}

export interface Activity {
  title: string;
  organization: string;
  date: string;
  desc: string;
}

export interface Certification {
  provider: string;
  title: string;
}

export interface PortfolioData {
  personal: {
    name: string;
    title: string;
    roles: string[];
    bio: string[];
    location: string;
    email: string;
    status: string;
    campus: string;
  };
  education: {
    degree: string;
    specialization: string;
    semester: string;
    institution: string;
    location: string;
    cgpa: string | null;
  };
  skills: {
    languages: string[];
    frameworks: string[];
    aiMl: string[];
    cloudInfrastructure: string[];
  };
  projects: Project[];
  certifications: Certification[];
  activities: Activity[];
  socialLinks: {
    linkedin: string;
    github: string;
    twitter: string;
    youtube: string;
    instagram: string;
  };
  careerGoals: string[];
  contact: {
    email: string;
    cta: string;
  };
}

export const portfolioData: PortfolioData = {
  personal: {
    name: "Rajdeep Patel",
    title: "Founder: SYGNIFIX",
    roles: [
      "Founder of SYGNIFIX",
      "Google Student Ambassador 2026",
      "Miro Meetup Ambassador"
    ],
    bio: [
      "I am a B.Tech student specializing in Artificial Intelligence and Machine Learning (AI/ML) at Technocrats Institute of Technology (TIT Excellence) in Bhopal, currently in Semester 4.",
      "As the founder of SYGNIFIX, I direct a custom software agency building high-performance web systems, visual collaborations, and AI-driven automation routines.",
      "I am deeply involved in tech communities. As a selected Google Student Ambassador (GSA 2026, GID: 2606) and Miro Meetup Ambassador, I design, host, and facilitate tech meetups, visual collaboration jams, and AI developer workshops."
    ],
    location: "Bhopal, MP, India 🇮🇳",
    email: "patelrajdeep537@gmail.com",
    status: "LEARNING IN PUBLIC / AVAILABLE FOR HIRES",
    campus: "TIT (EXCELLENCE)"
  },
  education: {
    degree: "B.Tech",
    specialization: "Computer Science and Engineering (Artificial Intelligence and Machine Learning)",
    semester: "Semester 4",
    institution: "Technocrats Institute of Technology (TIT Excellence)",
    location: "Bhopal, MP, India",
    cgpa: null // Not specified in portfolio
  },
  skills: {
    languages: ["Java (DSA)", "C++", "Python", "HTML", "CSS", "JavaScript (In progress)"],
    frameworks: ["Express.js", "Node.js", "React.js", "Three.js", "Tailwind CSS", "Miro (Visual Collab)"],
    aiMl: ["Claude API", "Gemini API", "Hugging Face API", "AI Agents", "LLM Prompt Engineering", "Agentic AI"],
    cloudInfrastructure: ["Google Cloud Platform", "Azure Cloud", "Red Hat Linux", "Git / GitHub", "VS Code", "Google APIs"]
  },
  projects: [
    {
      num: "01",
      title: "OmniBiz AI Enterprise",
      role: "Lead Full-stack Developer",
      desc: "Premium AI-powered business dashboard for small retail (kirana) stores built in ~7 hours for MLHacks individual hackathon. Includes 6 AI modules, utilizing Express.js, Claude API, and Hinglish prompts, powered by Google APIs.",
      stack: ["EXPRESS.JS", "CLAUDE API", "GOOGLE APIS", "NODE.JS", "HINGLISH PROMPTING"],
      url: "https://github.com/Rajdeeppatel1",
      status: "LIVE"
    },
    {
      num: "02",
      title: "SYGNIFIX Solutions Platform",
      role: "Founder & Lead Architect",
      desc: "Autonomous SaaS architectures providing custom client telemetry, automated growth loops, outbound sales orchestration, and custom LLM agent systems serving as virtual employees.",
      stack: ["REACT", "NEXT.JS", "EXPRESS", "CLAUDE API", "API INTEGRATIONS"],
      url: "https://sygnifix.vercel.app",
      status: "LIVE"
    },
    {
      num: "03",
      title: "SentiCheck Sentiment Analyzer",
      role: "AI/ML Engineer",
      desc: "A sentiment analysis tool designed with a dark developer UI, leveraging Hugging Face APIs to classify textual datasets with high accuracy.",
      stack: ["HUGGING FACE API", "JAVASCRIPT", "DARK UI", "NLP", "MODEL INFERENCE"],
      status: "PRODUCTION"
    },
    {
      num: "04",
      title: "Meridian Estates Page",
      role: "Frontend UI/UX Developer",
      desc: "A premium, high-converting real estate landing page featuring custom layouts, sleek animations, and responsive components built for luxury markets.",
      stack: ["HTML", "VANILLA CSS", "JAVASCRIPT", "AESTHETIC CSS", "RESPONSIVE"],
      status: "LIVE"
    },
    {
      num: "05",
      title: "Personal AI Portfolio Hub",
      role: "Core Developer",
      desc: "Live interactive portfolio website tracking professional milestones, Google Student & Miro Meetup Ambassador updates, and software architectures.",
      stack: ["HTML", "CSS", "JAVASCRIPT", "THREE.JS", "VITE.JS"],
      url: "https://rajdeeppatel1.github.io/.aiportfolio/",
      status: "LIVE"
    },
    {
      num: "06",
      title: "Rajdeep Tech Education",
      role: "Tech Educator & Organizer",
      desc: "Learning and resource tracker supporting student developers with tutorials on cloud computing certifications, Linux administration, and ambassador programs.",
      stack: ["HTML", "VANILLA CSS", "STATIC ROUTING", "GIT", "COMMUNITY LECTURES"],
      url: "https://rajdeeppatel1.github.io/Rajdeep-Tech-Education/",
      status: "COMMUNITY"
    }
  ],
  certifications: [
    { provider: "Oracle Cloud Infrastructure", title: "Oracle AI Foundations Associate" },
    { provider: "Oracle Professional", title: "OCI Generative AI Professional" },
    { provider: "Oracle Agentic", title: "Oracle Agentic AI Foundations" },
    { provider: "Red Hat Enterprise Linux", title: "Red Hat Linux Fundamentals (RH104)" },
    { provider: "Microsoft Certified", title: "Fabric Analytics Engineer Associate (DP-600)" },
    { provider: "Google Cloud Platform", title: "Google Cloud Arcade Novice (Completed Labs + Swags)" }
  ],
  activities: [
    {
      title: "Presented AI Revolution & Attended local meets",
      organization: "CAPGEMINI CODEXPERIENCE LAB / MICROSOFT LOCALHOST",
      date: "JUNE 2026",
      desc: "Presented 'The AI Revolution' at Capgemini Lab in college. Attended deep-dive sessions at Microsoft Build / Localhost Bhopal (AI Agents, GitHub Copilot, Azure Cloud) and pitched SYGNIFIX at Miro Build Day."
    },
    {
      title: "Google Ambassador & Built OmniBiz AI",
      organization: "GSA INDIA / MLHACKS",
      date: "MAY 2026",
      desc: "Officially onboarded as Google Student Ambassador 2026. Built 'OmniBiz AI' dashboard in ~7 hours for MLHacks individual hackathon, utilizing Google APIs."
    },
    {
      title: "Google Cloud Arcade Completion",
      organization: "GOOGLE CLOUD SYSTEMS",
      date: "APRIL 2026",
      desc: "Completed hands-on labs for Google Cloud Arcade Novice, gaining cloud infrastructure experience and program rewards."
    },
    {
      title: "Foundations & Agency Pitches",
      organization: "RAJDEEP TECH EDUCATION / SYGNIFIX CLIENTS",
      date: "MARCH 2026",
      desc: "Completed HTML modules for the public education tracker and pitched SYGNIFIX custom software configurations for local client pipelines."
    }
  ],
  socialLinks: {
    linkedin: "https://www.linkedin.com/in/rajdeep-patel-b80b85341",
    github: "https://github.com/Rajdeeppatel1",
    twitter: "https://x.com/Rajdeep5085348",
    youtube: "https://youtube.com/@sygnifix",
    instagram: "https://instagram.com/rajdeepatel.ai"
  },
  careerGoals: [
    "Building AI-powered products and developer-focused solutions.",
    "Making advanced tech solutions accessible and automated for growth-minded clients under SYGNIFIX.",
    "Fostering strong tech communities as a Google Student Ambassador and Miro Meetup Ambassador."
  ],
  contact: {
    email: "patelrajdeep537@gmail.com",
    cta: "Contact Rajdeep via Email or standard contact forms on the portfolio."
  }
};
