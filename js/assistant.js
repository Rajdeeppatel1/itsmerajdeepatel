// Centralized Portfolio Knowledge Base
const portfolioData = {
  personal: {
    name: "Rajdeep Patel",
    title: "Founder: SYGNIFIX",
    roles: [
      "Founder of SYGNIFIX",
      "Google Student Ambassador 2026",
      "Miro Student Ambassador"
    ],
    bio: [
      "I am a B.Tech student specializing in Artificial Intelligence and Machine Learning (AI/ML) at Technocrats Institute of Technology (TIT Excellence) in Bhopal, currently in Semester 4.",
      "As the founder of SYGNIFIX, I direct a custom software agency building high-performance web systems, visual collaborations, and AI-driven automation routines.",
      "I am deeply involved in tech communities. As a selected Google Student Ambassador (GSA 2026, GID: 2606) and Miro Student Ambassador, I design, host, and facilitate tech meetups, visual collaboration jams, and AI developer workshops."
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
      desc: "Live interactive portfolio website tracking professional milestones, Google/Miro student ambassador updates, and software architectures.",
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

  let lastTopic = "";

  const formatMessageText = (text) => {
    let formatted = text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    formatted = formatted.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
    formatted = formatted.replace(/^• (.*?)$/gm, "<div style='margin-left: 8px; margin-top: 4px; display: list-item; list-style-type: disc;'>$1</div>");
    formatted = formatted.replace(/\n/g, "<br>");
    return formatted;
  };

  // --- NLP Matcher ---
  const matchResponse = (query) => {
    const cleaned = query.toLowerCase().trim();
    const has = (...keywords) => keywords.some(k => cleaned.includes(k));

    if (cleaned === "hi" || cleaned === "hello" || cleaned === "hey" || cleaned === "sup" || cleaned === "yo" || cleaned === "namaste") {
      return {
        text: "Hello! I am Rajdeep's portfolio assistant. 🤖\n\nHow can I help you today? You can ask me about my projects, skills, education, experience, or how we can collaborate!"
      };
    }
    if (has("how are you", "how's it going", "how is it going")) {
      return {
        text: "I'm doing great, thank you for asking! Ready to help you explore Rajdeep's work and qualifications. What would you like to know?"
      };
    }
    if (has("thank you", "thanks", "tanks", "ty")) {
      return {
        text: "You're very welcome! Let me know if you have any other questions about Rajdeep's portfolio."
      };
    }
    if (has("bye", "goodbye", "see ya", "exit")) {
      return {
        text: "Goodbye! Thanks for visiting. Have an amazing day! 👋"
      };
    }
    if (cleaned === "help" || has("what can you do", "instructions", "features")) {
      return {
        text: "I am an interactive AI assistant that knows everything about Rajdeep Patel. You can ask me:\n\n• **Skills**: 'What languages do you know?'\n• **Projects**: 'Tell me about OmniBiz or Sygnifix'\n• **Experience**: 'What is your background?'\n• **Education**: 'Where do you study?'\n• **Contact**: 'How can I reach you?'"
      };
    }

    const isPersonalContext = has(
      "rajdeep", "patel", "skill", "tech", "lang", "know", "code", "java", "c++", 
      "python", "javascript", "js", "html", "css", "framework", "ai", "ml", 
      "generative", "prompt", "llm", "agent", "project", "build", "create", 
      "portfolio", "sygnifix", "omnibiz", "senticheck", "meridian", "education", 
      "gsa", "google student", "miro", "ambassador", "tit", "bhopal", "sem", 
      "cgpa", "grade", "gpa", "hackathon", "mlhacks", "intern", "hire", "job", 
      "work", "opportunity", "contact", "email", "mail", "reach", "github", 
      "linkedin", "social", "twitter", "x.com", "instagram", "youtube", "collaborate", 
      "co-founder", "cofounder", "startup", "resume"
    );

    if (!isPersonalContext) {
      if (lastTopic === "skills" && has("more", "detail", "other")) {
        lastTopic = "projects";
        return {
          text: "Besides those core skills, Rajdeep has built real-world projects applying them, such as OmniBiz AI (built in 7 hours) and the Sygnifix platform. Would you like to hear about his projects?",
          actions: [{ label: "View Projects", actionType: "nav", payload: "#projects" }]
        };
      }
      if (lastTopic === "projects" && has("more", "other", "next")) {
        return {
          text: "You can find all of Rajdeep's repositories directly on GitHub! Type 'github' or click below to check them out.",
          actions: [{ label: "Go to GitHub", actionType: "link", payload: portfolioData.socialLinks.github }]
        };
      }
      return {
        text: "I’m here to help you explore Rajdeep’s portfolio. You can ask me about his projects, skills, experience, hackathons, education, or how to collaborate with him."
      };
    }

    if (has("who is", "about rajdeep", "tell me about", "who are you")) {
      lastTopic = "about";
      return {
        text: `Rajdeep Patel is a B.Tech student specializing in AI/ML (currently in Semester 4) at TIT Excellence Bhopal. He is the Founder of SYGNIFIX, a selected Google Student Ambassador 2026, and a Miro Student Ambassador.\n\nHe is passionate about building autonomous AI integrations, full-stack systems, and learning in public.`,
        actions: [{ label: "View About Details", actionType: "nav", payload: "#about" }]
      };
    }

    if (has("cgpa", "grade", "marks", "gpa", "percentage")) {
      lastTopic = "education";
      return { text: "I don't have that information in Rajdeep's portfolio yet." };
    }

    if (has("education", "study", "college", "university", "school", "tit")) {
      lastTopic = "education";
      return {
        text: `Rajdeep is pursuing his B.Tech in CSE (Artificial Intelligence and Machine Learning) at TIT Excellence in Bhopal (Semester 4).\n\nHe is also active as a Google Student Ambassador and Miro Student Ambassador.`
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

    if (has("ai projects", "ml projects", "omnibiz", "senticheck", "sentiment")) {
      lastTopic = "projects";
      return {
        text: `Rajdeep has built several AI/ML projects:\n\n1. **OmniBiz AI Enterprise**: An AI-powered retail business dashboard utilizing Express.js, Claude API, and Google APIs.\n2. **SentiCheck Sentiment Analyzer**: A text classification utility leveraging Hugging Face APIs.\n3. **SYGNIFIX Agentic Systems**: Custom LLM agents performing specialized autonomous work.`,
        actions: [{ label: "Show Projects Section", actionType: "nav", payload: "#projects" }]
      };
    }

    if (has("project", "built", "created", "works", "portfolio site")) {
      lastTopic = "projects";
      return {
        text: `Rajdeep has developed multiple projects under the SYGNIFIX banner and individual hackathons, including:\n\n• **OmniBiz AI Enterprise** (MLHacks)\n• **SYGNIFIX Solutions Platform** (Agency SaaS)\n• **SentiCheck Sentiment Analyzer** (AI/ML)\n• **Meridian Estates Page** (Frontend UI/UX)\n\nHe focuses on high-performance web systems and generative AI orchestration.`,
        actions: [{ label: "Go to Projects Section", actionType: "nav", payload: "#projects" }]
      };
    }

    if (has("hackathon", "mlhacks")) {
      lastTopic = "projects";
      return { text: `Rajdeep participated in **MLHacks** (an individual hackathon) where he engineered **OmniBiz AI Enterprise**—a retail dashboard with 6 AI modules—in just ~7 hours, leveraging Express.js, Claude API, and Google APIs.` };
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
        text: `Why hire Rajdeep Patel?\n\n• **Strong DSA Skills**: Solid foundation in Java and C++ data structures and algorithms.\n• **AI Tool Skills**: Deep knowledge in Generative AI, LLM Prompt Engineering, Agentic AI, and APIs (Claude, Gemini, Hugging Face).\n• **Web Development Skills**: Proficient in building high-performance web systems (React, Express, Node, Next.js).\n• **Proven Builder**: Founded his own software agency, SYGNIFIX, and built OmniBiz AI in only 7 hours for a hackathon.\n• **Certified Expertise**: Microsoft Certified: Fabric Analytics Engineer Associate (DP-600), OCI Generative AI Professional, Oracle Agentic AI Foundations, Red Hat Linux.\n• **Community Leader**: Google Student Ambassador 2026 & Miro Student Ambassador.`,
        actions: [{ label: "Contact Details", actionType: "nav", payload: "#contact" }]
      };
    }

    return {
      text: "I don't have that specific information in Rajdeep's portfolio yet, but you can explore his projects, capabilities, or send him a message directly."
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
      bubble.innerHTML = formatMessageText(text);
    } else {
      bubble.innerText = text;
    }
    content.appendChild(bubble);

    if (actions && actions.length > 0) {
      const actionsContainer = document.createElement("div");
      actionsContainer.className = "ai-chat-actions-container";

      actions.forEach(act => {
        const btn = document.createElement("button");
        btn.className = "ai-chat-action-btn";
        btn.innerText = act.label;
        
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
          if (act.actionType === 'link') {
            window.open(act.payload, '_blank');
          } else if (act.actionType === 'nav') {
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
    row.innerHTML = `
      <div class="ai-chat-avatar">🤖</div>
      <div class="ai-chat-msg-content">
        <div class="ai-chat-bubble" style="padding: 10px;">
          <div class="ai-chat-typing">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    `;
    chatFeed.appendChild(row);
    chatFeed.scrollTop = chatFeed.scrollHeight;
    return row;
  };

  const processUserMessage = (text) => {
    if (!text.trim()) return;
    playClick();
    appendMessage("user", text);
    chatInput.value = "";

    const typingIndicator = showTypingIndicator();

    setTimeout(() => {
      typingIndicator.remove();
      const response = matchResponse(text);
      appendMessage("assistant", response.text, response.actions);
      playSuccess();
    }, 700);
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
          text = `### 💼 Internship Brief for Rajdeep Patel\n\n• **Main Focus**: Seeking AI/ML Engineering or Full-Stack Web Development internships.\n• **Technical Skills**: Java (DSA), Python, Express.js, React.js, Google Cloud, APIs.\n• **Experience**: Founder of SYGNIFIX solutions, Google Student Ambassador 2026.\n• **Certifications**: Microsoft Certified: Fabric Analytics Engineer Associate (DP-600), OCI Generative AI Professional.\n• **Projects**: OmniBiz AI (built in 7 hours).`;
          actions = [{ label: "Get In Touch", actionType: "nav", payload: "#contact" }];
        } else if (opt === "Collaboration") {
          text = `### 🤝 Collaboration Brief\n\n• **Focus**: Highly interested in working on open-source products, advanced developer toolings, or custom agency setups.\n• **Core Interests**: LLM Agentic pipelines, Miro workshop formats, and cloud systems automation.\n• **Experience**: Led community workshops as GSA 2026.`;
          actions = [{ label: "Collaborate", actionType: "nav", payload: "#contact" }];
        } else if (opt === "Startup") {
          text = `### 🚀 Startup / Cofounder Brief\n\n• **Focus**: Rapid product building, automated outreach, outbound pipelines, and full-stack systems.\n• **Highlights**: Foundational experience founding SYGNIFIX agency, deep knowledge in Agentic AI and prompt flows.`;
          actions = [{ label: "Discuss Ideas", actionType: "nav", payload: "#contact" }];
        } else if (opt === "Hackathon") {
          text = `### 🏆 Hackathon Teammate Brief\n\n• **Focus**: Rapid prototyping, full-stack modules, AI agent integrations.\n• **Proudes Hack**: Built the "OmniBiz AI" Kirana-store dashboard with 6 modules in ~7 hours for MLHacks.`;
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
