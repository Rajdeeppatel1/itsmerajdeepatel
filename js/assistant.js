// Centralized Portfolio Knowledge Base
const portfolioData = {
  personal: {
    name: "Rajdeep Patel",
    title: "Founder: SYGNIFIX",
    tagline: "I build cool products. I'm a developer, community builder and curious mind exploring technology, AI and everything in between.",
    roles: [
      "Founder of SYGNIFIX",
      "Google Student Ambassador 2026",
      "Google Cloud Arcade Facilitator",
      "Miro Meetup Ambassador"
    ],
    bio: [
      "I am a B.Tech CSE student specializing in Artificial Intelligence and Machine Learning (AI/ML) at Technocrats Institute of Technology (TIT Excellence) in Bhopal (2024–2028, expected May 2028).",
      "As Founder & Lead Developer of SYGNIFIX, I build custom websites, modular full-stack applications, and AI automation workflows.",
      "I believe strongly in Learning in Public — as a Google Student Ambassador 2026 (GID: 2606), Google Cloud Arcade Facilitator, and Miro Meetup Ambassador, I love hosting and attending tech events, networking with new people, and exploring new AI technology."
    ],
    communityEvents: [
      {
        name: "Miro Community Meetup #01",
        venue: "La Pino'z, Bhopal",
        role: "Host & Community Builder",
        summary: "Introduced students to Miro, explained basic features, and demonstrated how collaborative whiteboards support brainstorming, planning, teamwork, and productivity."
      },
      {
        name: "Miro Community Meetup #02",
        venue: "Burger King, Bhopal",
        role: "Host & Community Builder",
        stats: "60+ registrations, 40+ attendees, 30+ new Miro accounts created",
        summary: "Hands-on session where participants created Miro accounts, explored student offers/benefits, and practiced visual collaboration for academic projects."
      }
    ],
    certifications: [
      "Oracle AI Foundations Associate",
      "OCI Generative AI Professional",
      "Oracle Agentic AI Foundations",
      "Red Hat Linux Fundamentals (RH104)",
      "Microsoft Certified: Fabric Analytics Engineer Associate (DP-600)",
      "Microsoft Certified: Azure Fundamentals (AZ-900)",
      "Google Cloud Arcade Novice"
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
    cgpa: null
  },
  skills: {
    languages: ["Java (DSA)", "C++", "Python", "HTML", "CSS", "JavaScript (In progress)"],
    frameworks: ["Express.js", "Node.js", "React.js", "Three.js", "Tailwind CSS", "Miro (Visual Collab)"],
    aiMl: ["Claude Code", "Claude API", "Gemini API", "Hugging Face API", "AI Agents", "LLM Prompt Engineering", "Agentic AI"],
    cloudInfrastructure: ["Google Cloud Platform", "Azure Cloud", "Red Hat Linux", "Git / GitHub", "VS Code", "Google APIs"]
  },
  projects: [
    {
      num: "01",
      title: "SkillNav — Inclusive Career Navigator",
      role: "Full-Stack & AI Architect",
      desc: "Skills-first, bias-aware career matching and workforce equity platform built with React, FastAPI, and Gemini AI, featuring counterfactual fairness audits and WCAG 2.1 AA accessibility.",
      stack: ["REACT", "FASTAPI", "GEMINI AI", "WCAG 2.1 AA"],
      url: "https://workforce-inclusive-platform-sap-ha.vercel.app/onboarding",
      status: "LIVE"
    },
    {
      num: "02",
      title: "SYGNIFIX Technologies",
      role: "Founder & Lead Architect",
      desc: "Custom Websites, AI & Software Automation studio delivering fast, high-converting web systems, intelligent workflow automation, and custom software solutions.",
      stack: ["REACT", "TYPESCRIPT", "VITE", "GSAP", "AI AUTOMATION"],
      url: "https://www.sygnifix.xyz/",
      status: "LIVE"
    },
    {
      num: "03",
      title: "Amplify Music",
      role: "Frontend Developer",
      desc: "Interactive HTML5 music streaming player featuring a looping audio-visualizer video stage, curated track playback controls, and music search.",
      stack: ["HTML5", "CSS3", "WEB AUDIO"],
      url: "https://amplify-music-sooty.vercel.app/",
      status: "LIVE"
    },
    {
      num: "04",
      title: "SentiCheck Sentiment Analyzer",
      role: "AI/ML Engineer",
      desc: "A sentiment analysis tool designed with a dark developer UI, leveraging Hugging Face APIs to classify textual datasets with high accuracy.",
      stack: ["HUGGING FACE API", "JAVASCRIPT", "DARK UI", "NLP", "MODEL INFERENCE"],
      status: "PRODUCTION"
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
      desc: "Empowering Future Engineers with AI & Coding Skills — an educational institute portal covering Courses, Faculty, and Contact pages with hands-on HTML/CSS/Java projects, AI/ML & Cloud curriculum, and placement prep.",
      stack: ["HTML5", "MULTI-PAGE", "AI & CODING", "CLOUD", "PLACEMENT PREP"],
      url: "https://rajdeep-tech-education.vercel.app/",
      status: "LIVE"
    },
    {
      num: "07",
      title: "workob.in",
      role: "AI & Full-Stack Builder",
      desc: "Apni kahani batao. Apna agla mauka pao. Voice-first AI career & employment platform turning Hindi, Hinglish & English voice stories into job-ready profiles, formal matches, and Local Kaam opportunities.",
      stack: ["REACT", "TYPESCRIPT", "THREE.JS", "TAILWIND CSS", "VOICE AI"],
      url: "https://workob-in-claude-hackathon-15-sept.vercel.app/",
      status: "LIVE"
    },
    {
      num: "08",
      title: "AnnaSetu — Smart Food Waste Management",
      role: "Frontend & Product Developer",
      desc: "Smart surplus food rescue and redistribution portal connecting food donors with verified NGOs and volunteers in Bhopal for real-time donation tracking and faster zero-waste pickups.",
      stack: ["REACT", "VITE", "FOOD RESCUE", "NGO COORDINATION"],
      url: "https://annasetu-pi.vercel.app/",
      status: "LIVE"
    },
    {
      num: "09",
      title: "Accento — Regional Dialects & Voice AI",
      role: "Full-Stack & Voice AI Developer",
      desc: "Real-time Indian voice translator and city-dialect adaptation platform supporting 11 Indian languages and regional styles including Bundelkhandi, Bhojpuri, Haryanvi, Punjabi, Awadhi, and Marathi dialects.",
      stack: ["REACT", "FASTAPI", "SARVAM AI", "TAILWIND CSS", "VOICE AI"],
      url: "https://accento-c3d4.vercel.app/",
      status: "LIVE"
    }
  ],
  socialLinks: {
    linkedin: "https://www.linkedin.com/in/rajdeep-patel-b80b85341",
    github: "https://github.com/Rajdeeppatel1",
    twitter: "https://x.com/Rajdeep5085348",
    youtube: "https://youtube.com/@sygnifix",
    instagram: "https://instagram.com/rajdeepatel.ai"
  }
};

// --- Browser Audio Engine (Synth Tones) ---
let audioCtx = null;
const isMuted = () => {
  try {
    return localStorage.getItem('sygnifix_os_muted') === 'true';
  } catch (e) {
    return false;
  }
};

const playTone = (freq, type = 'sine', duration = 0.1, volume = 0.05, glideTo) => {
  if (isMuted()) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    if (glideTo) {
      osc.frequency.exponentialRampToValueAtTime(glideTo, audioCtx.currentTime + duration);
    }

    gain.gain.setValueAtTime(0, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(volume, audioCtx.currentTime + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {
    console.warn("Audio Context Error", e);
  }
};

const playClick = () => playTone(600, 'sine', 0.03, 0.02);
const playOpen = () => {
  playTone(220, 'triangle', 0.3, 0.03, 880);
  setTimeout(() => playTone(1320, 'sine', 0.15, 0.02), 150);
};
const playSuccess = () => {
  const notes = [523, 659, 783, 1046];
  notes.forEach((n, idx) => {
    setTimeout(() => playTone(n, 'sine', 0.1, 0.02), idx * 60);
  });
};

// --- DOM References ---
document.addEventListener("DOMContentLoaded", () => {
  const chatContainer = document.getElementById("ai-chat-container");
  const chatBtn = document.getElementById("ai-chat-btn");
  const chatLabel = document.getElementById("ai-chat-label");
  const chatPanel = document.getElementById("ai-chat-panel");
  const chatClose = document.getElementById("ai-chat-close");
  const chatFeed = document.getElementById("ai-chat-feed");
  const chatForm = document.getElementById("ai-chat-form");
  const chatInput = document.getElementById("ai-chat-input");

  if (!chatBtn || !chatPanel) return;

  const togglePanel = (open) => {
    if (open) {
      playOpen();
      chatPanel.classList.remove("hidden");
      chatContainer.classList.add("hidden");
    } else {
      playClick();
      chatPanel.classList.add("hidden");
      chatContainer.classList.remove("hidden");
    }
  };

  chatBtn.addEventListener("click", () => togglePanel(true));
  chatLabel.addEventListener("click", () => togglePanel(true));
  chatClose.addEventListener("click", () => togglePanel(false));

  const CHAT_PROXY_ENDPOINT = "/api/chat";
  const MAX_USER_MESSAGE_LENGTH = 500;
  const MIN_SEND_INTERVAL_MS = 600;

  const conversationHistory = [];
  let isSending = false;
  let lastSendAt = 0;
  let lastTopic = "";

  const isSafeHttpUrl = (rawUrl) => {
    try {
      const parsed = new URL(rawUrl, window.location.origin);
      return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch {
      return false;
    }
  };

  const appendInlineFormatted = (container, line) => {
    const boldRegex = /\*\*(.*?)\*\*/g;
    let lastIndex = 0;
    let match;
    while ((match = boldRegex.exec(line)) !== null) {
      if (match.index > lastIndex) {
        container.appendChild(document.createTextNode(line.slice(lastIndex, match.index)));
      }
      const strong = document.createElement("strong");
      strong.textContent = match[1];
      container.appendChild(strong);
      lastIndex = boldRegex.lastIndex;
    }
    if (lastIndex < line.length) {
      container.appendChild(document.createTextNode(line.slice(lastIndex)));
    }
  };

  const createFormattedFragment = (text) => {
    const fragment = document.createDocumentFragment();
    const lines = String(text).split(/\r?\n/);

    lines.forEach((line, idx) => {
      const headingMatch = line.match(/^###\s+(.*)$/);
      const bulletMatch = line.match(/^(?:•|-|\*)\s+(.*)$/);

      if (headingMatch) {
        const strong = document.createElement("strong");
        strong.textContent = headingMatch[1];
        fragment.appendChild(strong);
      } else if (bulletMatch) {
        const bulletDiv = document.createElement("div");
        bulletDiv.style.marginLeft = "8px";
        bulletDiv.style.marginTop = "4px";
        bulletDiv.style.display = "list-item";
        bulletDiv.style.listStyleType = "disc";
        appendInlineFormatted(bulletDiv, bulletMatch[1]);
        fragment.appendChild(bulletDiv);
      } else {
        appendInlineFormatted(fragment, line);
      }

      if (idx < lines.length - 1 && !bulletMatch) {
        fragment.appendChild(document.createElement("br"));
      }
    });

    return fragment;
  };

  const inferActions = (query, replyText = "") => {
    const combined = `${query} ${replyText}`.toLowerCase();
    const actions = [];
    if (/(project|sygnifix|senticheck|skillnav|accento|amplify|workob|annasetu|tech education)/.test(combined)) {
      actions.push({ label: "View Projects", actionType: "nav", payload: "#projects" });
    }
    if (/(meetup|miro|gallery|event|highlight|la pino|burger king|speaking)/.test(combined)) {
      actions.push({ label: "Explore Gallery", actionType: "nav", payload: "#highlights" });
    }
    if (/(cert|az-900|azure|dp-600|oracle|red hat|rh104)/.test(combined)) {
      actions.push({ label: "View Certifications", actionType: "nav", payload: "#certifications" });
    }
    if (/(arcade|facilitator|ambassador|experience|role)/.test(combined)) {
      actions.push({ label: "View Experience", actionType: "nav", payload: "#experience" });
    }
    if (/(skill|tech|java|python|c\+\+|cloud|oracle|red hat|certificate)/.test(combined)) {
      actions.push({ label: "View Skills", actionType: "nav", payload: "#skills" });
    }
    if (/(contact|email|hire|intern|collaborat|startup|reach)/.test(combined)) {
      actions.push({ label: "Contact Rajdeep", actionType: "nav", payload: "#contact" });
    }
    if (/github/.test(combined)) {
      actions.push({ label: "GitHub", actionType: "link", payload: portfolioData.socialLinks.github });
    }
    if (/linkedin/.test(combined)) {
      actions.push({ label: "LinkedIn", actionType: "link", payload: portfolioData.socialLinks.linkedin });
    }
    return actions.slice(0, 3);
  };

  const askGemini = async (userText) => {
    const nextHistory = [
      ...conversationHistory.slice(-10),
      { role: "user", parts: [{ text: userText }] }
    ];

    const res = await fetch(CHAT_PROXY_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: nextHistory })
    });

    if (!res.ok) {
      throw new Error(`Chat proxy ${res.status}`);
    }

    const data = await res.json();
    const reply = typeof data?.reply === "string" ? data.reply.trim() : "";
    if (!reply) {
      throw new Error("Empty Gemini response");
    }

    conversationHistory.push(
      { role: "user", parts: [{ text: userText }] },
      { role: "model", parts: [{ text: reply }] }
    );
    if (conversationHistory.length > 16) {
      conversationHistory.splice(0, conversationHistory.length - 16);
    }

    return {
      text: reply,
      actions: inferActions(userText, reply)
    };
  };

  // --- NLP Matcher ---
  const matchResponse = (query) => {
    const cleaned = query.toLowerCase().trim();
    const has = (...keywords) => keywords.some(k => cleaned.includes(k));

    if (cleaned === "hi" || cleaned === "hello" || cleaned === "hey" || cleaned === "sup" || cleaned === "yo" || cleaned === "namaste") {
      return {
        text: "Hey there! 👋 I'm Rajdeep's AI assistant. I can tell you all about:\n\n• **Who Rajdeep is** (B.Tech AI/ML, Founder @ SYGNIFIX, Tech Community Builder)\n• **Live Projects** (SkillNav, workob.in, AnnaSetu, SYGNIFIX & more)\n• **Roles & Events** (GSA 2026, Google Cloud Arcade Facilitator, Miro Meetups)\n• **Certifications, Hackathons & Contact**\n\nWhat would you like to know first, or do you need anything specific?"
      };
    }
    if (has("how are you", "how's it going", "how is it going")) {
      return {
        text: "I'm doing great, thanks for asking! Happy to share anything about Rajdeep's background, projects, meetups, or collaborations. What can I help you with today?"
      };
    }
    if (has("thank you", "thanks", "tanks", "ty")) {
      return {
        text: "You're very welcome! 😊 Let me know if you need anything else — project links, hackathon highlights, certifications, or Rajdeep's contact details!"
      };
    }
    if (has("bye", "goodbye", "see ya", "exit")) {
      return {
        text: "Goodbye! Thanks for stopping by Rajdeep's portfolio. Reach out anytime if you need anything else! 👋"
      };
    }
    if (cleaned === "help" || has("what can you do", "instructions", "features")) {
      return {
        text: "I know Rajdeep Patel's full story, projects, and community work! Try asking:\n\n• **About**: 'Tell me about Rajdeep'\n• **Projects**: 'What has he built?' (SkillNav, workob.in, AnnaSetu, SYGNIFIX)\n• **Community**: 'Tell me about his meetups or speaking'\n• **Certifications**: 'What certifications does he hold?'\n• **Hiring / Collab**: 'Is he open to internships or collaborations?'\n\nLet me know what you'd like to explore next!"
      };
    }

    const isPersonalContext = has(
      "rajdeep", "patel", "skill", "tech", "lang", "know", "code", "java", "c++",
      "python", "javascript", "js", "html", "css", "framework", "ai", "ml",
      "generative", "prompt", "llm", "agent", "project", "build", "create",
      "portfolio", "sygnifix", "skillnav", "accento", "workob", "annasetu", "amplify", "senticheck",
      "education", "gsa", "google student", "arcade", "facilitator", "miro", "ambassador",
      "meetup", "event", "speaking", "speaker", "tit", "bhopal", "sem",
      "cgpa", "grade", "gpa", "hackathon", "sap", "symbiosis", "sih", "mlhacks",
      "cert", "certificate", "azure", "az-900", "dp-600", "oracle", "red hat",
      "intern", "hire", "job", "work", "opportunity", "contact", "email", "mail",
      "reach", "github", "linkedin", "twitter", "x.com", "instagram", "youtube",
      "collaborate", "co-founder", "cofounder", "startup", "resume", "about", "who"
    );

    if (!isPersonalContext) {
      if (lastTopic === "skills" && has("more", "detail", "other")) {
        lastTopic = "projects";
        return {
          text: "Besides those skills, Rajdeep applies them in live products like **SkillNav**, **workob.in**, **AnnaSetu**, and **SYGNIFIX**. Want me to walk through one of these projects or show you the Projects section?",
          actions: [{ label: "View Projects", actionType: "nav", payload: "#projects" }]
        };
      }
      if (lastTopic === "projects" && has("more", "other", "next")) {
        return {
          text: "You can check out all of Rajdeep's code and open builds on GitHub! Need anything else — like certifications, meetups, or contact info?",
          actions: [{ label: "Go to GitHub", actionType: "link", payload: portfolioData.socialLinks.github }]
        };
      }
      return {
        text: "I'm here to help you learn more about Rajdeep Patel! Ask me about his **bio & background**, **live projects**, **roles & meetups**, **hackathons**, **certifications**, or **how to connect** — let me know what you need!"
      };
    }

    if (has("who is", "about rajdeep", "tell me about", "who are you", "introduce", "background")) {
      lastTopic = "about";
      return {
        text: `**Rajdeep Patel** is a developer, AI/ML builder, and active tech community leader from Bhopal, India:\n\n• **Education**: B.Tech in CSE (AI/ML) at TIT Excellence, Bhopal (2024–2028, currently Semester 4)\n• **Founder @ SYGNIFIX**: Directing custom websites, full-stack products, and AI automation workflows\n• **Community Leadership**: Google Student Ambassador 2026, Google Cloud Arcade Facilitator, and Miro Meetup Ambassador\n• **Hackathons**: SAP HackFest 2026 Finalist (Symbiosis College, Pune) & SIH 2025 National Level Finalist\n• **Personality**: Loves hosting & attending tech events, networking with new people, and Learning in Public\n\nWould you like to hear about his live projects, community meetups, certifications, or hiring availability?`,
        actions: [{ label: "View About Details", actionType: "nav", payload: "#about" }]
      };
    }

    if (has("cgpa", "grade", "marks", "gpa", "percentage")) {
      lastTopic = "education";
      return { text: "CGPA and grades aren't listed on the portfolio yet, though I can share Rajdeep's degree timeline, projects, or certifications if you'd like!" };
    }

    if (has("education", "study", "college", "university", "school", "tit")) {
      lastTopic = "education";
      return {
        text: `Rajdeep is pursuing his **B.Tech in CSE (AI/ML Specialization)** at **Technocrats Institute of Technology (TIT Excellence)**, Bhopal (2024–2028, expected graduation May 2028; currently Semester 4).\n\nAlongside academics, he leads **SYGNIFIX**, serves as a **Google Student Ambassador 2026**, **Google Cloud Arcade Facilitator**, and **Miro Meetup Ambassador**. Let me know if you'd like to explore his certifications or projects next!`
      };
    }

    if (has("cert", "az-900", "azure", "dp-600", "oracle", "red hat", "rh104")) {
      lastTopic = "certifications";
      return {
        text: `Rajdeep holds **7 verified certifications** across Cloud, AI, and Linux:\n\n${portfolioData.personal.certifications.map(c => `• **${c}**`).join("\n")}\n\nLet me know if you'd like to jump to his Certifications section or explore how he applies these skills in projects!`,
        actions: [{ label: "View Certifications", actionType: "nav", payload: "#certifications" }]
      };
    }

    if (has("meetup", "miro", "la pino", "burger king", "speaking", "speaker", "event", "community", "arcade", "facilitator")) {
      lastTopic = "community";
      return {
        text: `Rajdeep loves hosting and speaking at tech & builder events:\n\n• **Miro Community Meetup #01** (La Pino'z, Bhopal): Introduced students to visual collaboration & Miro whiteboards.\n• **Miro Community Meetup #02** (Burger King, Bhopal): 60+ registrations, 40+ attendees, 30+ new Miro accounts created.\n• **Google Student Ambassador 2026 & Cloud Arcade Facilitator**: Mentoring peers across GCP labs, AI tools & campus workshops.\n• **Speaking**: Delivered stage talks & Builder Hub community sessions in Bhopal.\n\nWant to view the event photos in the Gallery or ask anything else?`,
        actions: [{ label: "Explore Gallery", actionType: "nav", payload: "#highlights" }]
      };
    }

    if (has("java")) {
      lastTopic = "skills";
      return { text: `Yes, Rajdeep knows Java. He uses Java primarily for Data Structures and Algorithms (DSA) and solving programming problems.` };
    }
    if (has("c++", "cpp")) {
      lastTopic = "skills";
      return { text: `Yes, Rajdeep knows C++. It is one of his core languages for foundational programming and software development.` };
    }

    if (has("skill", "technology", "technologies", "languages", "know", "stack", "tool")) {
      lastTopic = "skills";
      const skills = portfolioData.skills;
      return {
        text: `Rajdeep's technical capabilities include:\n\n• **Core Languages**: ${skills.languages.join(", ")}\n• **Frameworks & Tools**: ${skills.frameworks.join(", ")}\n• **AI / ML Integration**: ${skills.aiMl.join(", ")}\n• **Cloud & Infrastructure**: ${skills.cloudInfrastructure.join(", ")}`,
        actions: [{ label: "Go to Skills Section", actionType: "nav", payload: "#skills" }]
      };
    }

    if (has("sygnifix")) {
      lastTopic = "projects";
      const proj = portfolioData.projects.find(p => p.title.toLowerCase().includes("sygnifix"));
      return {
        text: `**SYGNIFIX Solutions Platform** (founded by Rajdeep) is an autonomous SaaS architecture agency.\n\n• **Role**: Founder & Lead Architect\n• **Description**: ${proj.desc}\n• **Tech Stack**: ${proj.stack.join(", ")}`,
        actions: [{ label: "View Project Live", actionType: "link", payload: proj.url }]
      };
    }

    if (has("accento")) {
      lastTopic = "projects";
      const proj = portfolioData.projects.find(p => p.title.toLowerCase().includes("accento"));
      return {
        text: `**${proj.title}** is Rajdeep's real-time Indian voice translator and city-dialect adaptation platform.\n\n• **Role**: ${proj.role}\n• **Description**: ${proj.desc}\n• **Tech Stack**: ${proj.stack.join(", ")}`,
        actions: [
          { label: "Open Accento Live", actionType: "link", payload: proj.url },
          { label: "Show Projects Section", actionType: "nav", payload: "#projects" }
        ]
      };
    }

    if (has("ai projects", "ml projects", "skillnav", "workob", "senticheck", "sentiment")) {
      lastTopic = "projects";
      return {
        text: `Rajdeep has built several AI/ML projects:\n\n1. **SkillNav — Inclusive Career Navigator**: Skills-first, bias-aware career matching platform built with React, FastAPI & Gemini AI.\n2. **Accento — Regional Dialects & Voice AI**: Real-time Indian voice translator and city-dialect adaptation platform powered by React, FastAPI & Sarvam AI.\n3. **workob.in**: Voice-first AI career & employment platform turning Hindi, Hinglish & English voice stories into job profiles.\n4. **SentiCheck Sentiment Analyzer**: A text classification utility leveraging Hugging Face APIs.\n5. **SYGNIFIX Agentic Systems**: Custom LLM workflows and AI automation.`,
        actions: [{ label: "Show Projects Section", actionType: "nav", payload: "#projects" }]
      };
    }

    if (has("project", "built", "created", "works", "portfolio site")) {
      lastTopic = "projects";
      return {
        text: `Rajdeep has built several live projects across AI, full-stack web, and community platforms, including:\n\n• **SkillNav — Inclusive Career Navigator** (React, FastAPI, Gemini AI)\n• **SYGNIFIX Technologies** (Web, AI & Software Automation)\n• **Accento — Regional Dialects & Voice AI** (React, FastAPI, Sarvam AI)\n• **workob.in** (Voice-first AI Career Platform)\n• **AnnaSetu** (Smart Food Waste Management)\n• **Rajdeep Tech Education** & **Amplify Music**`,
        actions: [{ label: "Go to Projects Section", actionType: "nav", payload: "#projects" }]
      };
    }

    if (has("hackathon", "claude build day", "build day", "mlhacks", "sap", "symbiosis", "pune", "sih")) {
      lastTopic = "projects";
      return {
        text: `Rajdeep's hackathon highlights include:\n\n• **SAP HackFest 2026**: Finalist at Symbiosis College, Pune\n• **Claude Build Day**: Participant building rapid AI-first full-stack prototypes\n• **Smart India Hackathon 2025**: National Level Finalist\n• **SAP HackFest Regional** & **TechAchieve 2025**\n\nLet me know if you'd like details on any of his hackathon projects or anything else!`,
        actions: [{ label: "View Experience", actionType: "nav", payload: "#experience" }]
      };
    }

    if (has("contact", "email", "reach", "message", "linkedin", "github", "twitter", "social", "instagram", "youtube")) {
      lastTopic = "contact";
      const social = portfolioData.socialLinks;
      const acts = [{ label: "Contact Form", actionType: "nav", payload: "#contact" }];
      if (has("github")) acts.push({ label: "View GitHub", actionType: "link", payload: social.github });
      else if (has("linkedin")) acts.push({ label: "View LinkedIn", actionType: "link", payload: social.linkedin });
      else {
        acts.push({ label: "GitHub", actionType: "link", payload: social.github });
        acts.push({ label: "LinkedIn", actionType: "link", payload: social.linkedin });
      }

      return {
        text: `You can reach Rajdeep via:\n\n• **Email**: ${portfolioData.personal.email}\n• **GitHub**: ${social.github}\n• **LinkedIn**: ${social.linkedin}\n• **Twitter/X**: ${social.twitter}\n\nFeel free to dispatch a message payload directly on the Contact page!`,
        actions: acts
      };
    }

    if (has("intern", "internship", "hire", "job", "opportunity", "hiring")) {
      lastTopic = "career";
      return {
        text: `Rajdeep is currently available for internship opportunities! He is interested in AI/ML engineering, full-stack development, and software engineer positions.\n\nHe brings robust hands-on cloud skills (Oracle AI, OCI GenAI, Red Hat, GCP) and custom application delivery under SYGNIFIX.`,
        actions: [{ label: "Contact Rajdeep", actionType: "nav", payload: "#contact" }]
      };
    }

    if (has("startup", "cofounder", "collaborate", "collaboration", "contribute")) {
      lastTopic = "career";
      return {
        text: `Rajdeep is highly interested in startup collaborations! With experience as the founder of SYGNIFIX and hosting developer meetups, he contributes expertise in:\n\n• AI/ML & LLM Agent integrations\n• Full-stack systems design\n• Rapid prototyping (built dashboards in ~7 hours)\n• Technical community building`,
        actions: [{ label: "Collaborate", actionType: "nav", payload: "#contact" }]
      };
    }

    if (has("why should i hire", "hire him", "why hire", "contribute")) {
      lastTopic = "career";
      return {
        text: `Why work with or hire Rajdeep Patel?\n\n• **Strong Problem-Solving**: Solid Java (DSA), C++, and Python fundamentals.\n• **Applied AI Engineering**: Builds real-world LLM & Agentic products (**SkillNav**, **workob.in**) with Gemini, Claude & Hugging Face APIs.\n• **Full-Stack Delivery**: Ships fast, production web systems in React, TypeScript, Express, Node.js, and FastAPI.\n• **Founder Mindset**: Runs **SYGNIFIX Technologies** for custom web & AI automation clients.\n• **Certified Cloud & AI**: Microsoft DP-600 & AZ-900, OCI Generative AI Professional, Oracle AI & Agentic AI, Red Hat RH104.\n• **Community Leader**: Google Student Ambassador 2026, Google Cloud Arcade Facilitator, Miro Meetup Ambassador & SAP HackFest 2026 Finalist.\n\nNeed a quick resume-style summary or want to reach out to him directly?`,
        actions: [{ label: "Contact Details", actionType: "nav", payload: "#contact" }]
      };
    }

    return {
      text: "I don't have that specific detail in Rajdeep's portfolio yet, but I can share more about his projects, certifications, community meetups, or how to contact him. Anything else you need?"
    };
  };

  // --- Rendering UI Helpers ---
  const appendMessage = (sender, text, actions = []) => {
    const msgRow = document.createElement("div");
    msgRow.className = `ai-chat-msg-row ${sender}`;

    const avatar = document.createElement("div");
    avatar.className = "ai-chat-avatar";
    avatar.innerText = sender === "user" ? "👤" : "🤖";

    const content = document.createElement("div");
    content.className = "ai-chat-msg-content";

    const bubble = document.createElement("div");
    bubble.className = "ai-chat-bubble";
    if (sender === "assistant") {
      bubble.appendChild(createFormattedFragment(text));
    } else {
      bubble.textContent = text;
    }
    content.appendChild(bubble);

    if (actions && actions.length > 0) {
      const actionsContainer = document.createElement("div");
      actionsContainer.className = "ai-chat-actions-container";

      actions.forEach(act => {
        const btn = document.createElement("button");
        btn.className = "ai-chat-action-btn";
        btn.textContent = act.label;
        
        const arrow = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        arrow.setAttribute("viewBox", "0 0 24 24");
        arrow.setAttribute("width", "10");
        arrow.setAttribute("height", "10");
        arrow.setAttribute("fill", "none");
        arrow.setAttribute("stroke", "currentColor");
        arrow.setAttribute("stroke-width", "2.5");
        
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("x1", "7");
        line.setAttribute("y1", "17");
        line.setAttribute("x2", "17");
        line.setAttribute("y2", "7");
        arrow.appendChild(line);

        const poly = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
        poly.setAttribute("points", "7 7 17 7 17 17");
        arrow.appendChild(poly);

        btn.appendChild(arrow);

        btn.addEventListener("click", () => {
          playClick();
          if (act.actionType === 'link' && isSafeHttpUrl(act.payload)) {
            window.open(act.payload, '_blank', 'noopener,noreferrer');
          } else if (act.actionType === 'nav' && /^#[a-zA-Z0-9_-]+$/.test(act.payload)) {
            const target = document.querySelector(act.payload);
            if (target) {
              target.scrollIntoView({ behavior: 'smooth' });
              togglePanel(false);
            }
          }
        });
        actionsContainer.appendChild(btn);
      });
      content.appendChild(actionsContainer);
    }

    msgRow.appendChild(avatar);
    msgRow.appendChild(content);
    chatFeed.appendChild(msgRow);
    chatFeed.scrollTop = chatFeed.scrollHeight;
  };

  const showTypingIndicator = () => {
    const row = document.createElement("div");
    row.className = "ai-chat-msg-row assistant typing-row";

    const avatar = document.createElement("div");
    avatar.className = "ai-chat-avatar";
    avatar.textContent = "🤖";

    const content = document.createElement("div");
    content.className = "ai-chat-msg-content";

    const bubble = document.createElement("div");
    bubble.className = "ai-chat-bubble";
    bubble.style.padding = "10px";

    const typing = document.createElement("div");
    typing.className = "ai-chat-typing";
    typing.append(
      document.createElement("span"),
      document.createElement("span"),
      document.createElement("span")
    );

    bubble.appendChild(typing);
    content.appendChild(bubble);
    row.append(avatar, content);
    chatFeed.appendChild(row);
    chatFeed.scrollTop = chatFeed.scrollHeight;
    return row;
  };

  const processUserMessage = async (text) => {
    const trimmed = String(text || "").trim().slice(0, MAX_USER_MESSAGE_LENGTH);
    const now = Date.now();
    if (!trimmed || isSending || now - lastSendAt < MIN_SEND_INTERVAL_MS) return;
    lastSendAt = now;
    isSending = true;
    playClick();
    appendMessage("user", trimmed);
    chatInput.value = "";
    chatInput.disabled = true;

    const typingIndicator = showTypingIndicator();

    try {
      const response = await askGemini(trimmed);
      typingIndicator.remove();
      appendMessage("assistant", response.text, response.actions);
      playSuccess();
    } catch {
      typingIndicator.remove();
      const fallback = matchResponse(trimmed);
      appendMessage("assistant", fallback.text, fallback.actions);
      playSuccess();
    } finally {
      chatInput.disabled = false;
      chatInput.focus();
      isSending = false;
    }
  };

  // --- Suggestions click ---
  document.querySelectorAll(".ai-chat-sug-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      processUserMessage(btn.innerText);
    });
  });

  // --- Recruiter options click ---
  document.querySelectorAll(".ai-chat-recruiter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const opt = btn.getAttribute("data-opt");
      playClick();
      appendMessage("user", `Option Selected: ${opt}`);
      
      const typingIndicator = showTypingIndicator();

      setTimeout(() => {
        typingIndicator.remove();
        let text = "";
        let actions = [];

        if (opt === "Internship") {
          text = `### 💼 Internship Brief for Rajdeep Patel\n\n• **Main Focus**: Seeking AI/ML Engineering or Full-Stack Web Development internships.\n• **Technical Skills**: Java (DSA), Python, React.js, TypeScript, Express.js, FastAPI, Google Cloud & Azure.\n• **Experience**: Founder of SYGNIFIX, Google Student Ambassador 2026, Google Cloud Arcade Facilitator.\n• **Certifications**: Microsoft DP-600 & AZ-900, OCI Generative AI Professional, Oracle AI & Red Hat RH104.\n• **Flagship Builds**: SkillNav, workob.in, and AnnaSetu.\n\nWould you like his contact links or a closer look at any project?`;
          actions = [{ label: "Get In Touch", actionType: "nav", payload: "#contact" }];
        } else if (opt === "Collaboration") {
          text = `### 🤝 Collaboration Brief\n\n• **Focus**: Open-source products, AI/ML tools, full-stack web apps, and community tech events.\n• **Core Interests**: LLM Agentic workflows, inclusive AI systems, Miro workshops & cloud automation.\n• **Experience**: Hosted Miro Community Meetups #01 & #02 in Bhopal and serves as GSA 2026 & Cloud Arcade Facilitator.\n\nLet me know what kind of collaboration you have in mind!`;
          actions = [{ label: "Collaborate", actionType: "nav", payload: "#contact" }];
        } else if (opt === "Startup") {
          text = `### 🚀 Startup / Cofounder Brief\n\n• **Focus**: Rapid product building, AI workflow automation, and full-stack web delivery.\n• **Highlights**: Founded SYGNIFIX Technologies, built SkillNav & workob.in, and reached SAP HackFest 2026 Finals.\n\nWant to discuss an idea or connect with Rajdeep directly?`;
          actions = [{ label: "Discuss Ideas", actionType: "nav", payload: "#contact" }];
        } else if (opt === "Hackathon") {
          text = `### 🏆 Hackathon Teammate Brief\n\n• **Focus**: Rapid full-stack prototyping, Gemini/Claude AI integrations & pitch demos.\n• **Highlights**: SAP HackFest 2026 Finalist (Symbiosis College, Pune), SIH 2025 National Level Finalist, plus rapid builds like workob.in and AnnaSetu.\n\nNeed teammates or want to see his hackathon projects?`;
          actions = [{ label: "Partner Up", actionType: "nav", payload: "#contact" }];
        }

        appendMessage("assistant", text, actions);
        playSuccess();
      }, 750);
    });
  });

  // --- Submit handler ---
  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    processUserMessage(chatInput.value);
  });
});
