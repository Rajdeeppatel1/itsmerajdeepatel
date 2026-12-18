import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquare, 
  X, 
  Send, 
  Bot, 
  User, 
  Terminal, 
  ArrowUpRight, 
  Briefcase, 
  Sparkles,
  Github,
  Linkedin,
  Mail,
  Layers
} from 'lucide-react';
import { useSound } from '../hooks/useSound';
import { portfolioData, Project } from '../data/portfolioData';

interface AskRajdeepChatProps {
  currentView: string;
  onViewChange: (view: string) => void;
}

interface Message {
  sender: 'user' | 'assistant';
  text: string;
  actions?: Array<{
    label: string;
    actionType: 'link' | 'nav';
    payload: string;
  }>;
}

export const AskRajdeepChat: React.FC<AskRajdeepChatProps> = ({ currentView, onViewChange }) => {
  const { playKeyClick, playEnterClick, playSuccess, playError, playBoot } = useSound();
  
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'assistant',
      text: "Hello! I am Rajdeep's portfolio assistant. 🤖\n\nAsk me anything about his projects, skills, education, experience, or how you can collaborate with him!"
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Suggestions list
  const suggestions = [
    "Who is Rajdeep?",
    "What projects has he built?",
    "What are his AI/ML skills?",
    "Is he looking for internships?",
    "Why should I hire him?",
    "How can I contact him?"
  ];

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleOpen = () => {
    playBoot();
    setIsOpen(true);
  };

  const handleClose = () => {
    playEnterClick();
    setIsOpen(false);
  };

  const matchResponse = (query: string): { text: string; actions?: Message['actions'] } => {
    const cleaned = query.toLowerCase().trim();
    
    // Actions trigger check helper
    const has = (...keywords: string[]) => keywords.some(k => cleaned.includes(k));

    // Fallback/Polite redirection check: if the query doesn't match any personal/technical context
    const isPersonalContext = has(
      "rajdeep", "patel", "skill", "tech", "lang", "know", "code", "java", "c++", 
      "python", "javascript", "js", "html", "css", "framework", "ai", "ml", 
      "generative", "prompt", "llm", "agent", "project", "build", "create", 
      "portfolio", "sygnifix", "omnibiz", "senticheck", "meridian", "education", 
      "gsa", "google student", "miro", "ambassador", "tit", "bhopal", "sem", 
      "cgpa", "grade", "gpa", "hackathon", "mlhacks", "intern", "hire", "job", 
      "work", "opportunity", "contact", "email", "mail", "reach", "github", 
      "linkedin", "social", "twitter", "x.com", "instagram", "youtube", "collaborate", 
      "co-founder", "cofounder", "startup", "resume", "gallery", "highlight", "photo", "speaking", "meetup", "event", "community"
    );

    if (!isPersonalContext) {
      return {
        text: "I’m here to help you explore Rajdeep’s portfolio. You can ask me about his projects, skills, experience, hackathons, community events, or how to collaborate with him."
      };
    }

    // Gallery / Highlights / Speaking query
    if (has("gallery", "highlight", "photo", "speaking", "meetup", "event", "community journey")) {
      return {
        text: `Rajdeep is actively engaged in the tech ecosystem as a speaker, hackathon builder, Google Student Ambassador, and Miro Meetup Ambassador.\n\nYou can explore his interactive Gallery section featuring photos and moments from public speaking, meetups, hackathons, and community jams!`,
        actions: [
          { label: "View Gallery Highlights", actionType: "nav", payload: "highlights" }
        ]
      };
    }

    // 1. Who is Rajdeep / Tell me about Rajdeep
    if (has("who is", "about rajdeep", "tell me about", "who are you")) {
      return {
        text: `Rajdeep Patel is a B.Tech student specializing in AI/ML (currently in Semester 4) at TIT Excellence Bhopal. He is the Founder of SYGNIFIX, a selected Google Student Ambassador 2026, and a Miro Meetup Ambassador.\n\nHe is passionate about building autonomous AI integrations, full-stack systems, and learning in public.`,
        actions: [
          { label: "View About Details", actionType: "nav", payload: "about" }
        ]
      };
    }

    // 2. CGPA
    if (has("cgpa", "grade", "marks", "gpa", "percentage")) {
      return {
        text: "I don't have that information in Rajdeep's portfolio yet."
      };
    }

    // 3. Education / where does he study
    if (has("education", "study", "college", "university", "school", "tit")) {
      const edu = portfolioData.education;
      return {
        text: `Rajdeep is pursuing his ${edu.degree} in ${edu.specialization} at ${edu.institution} in Bhopal. He is currently in ${edu.semester}.\n\nHe is also active as a Google Student Ambassador and Miro Meetup Ambassador on campus.`
      };
    }

    // 4. Java / C++
    if (has("java")) {
      return {
        text: `Yes, Rajdeep knows Java. He uses Java primarily for Data Structures and Algorithms (DSA) and solving programming problems.`
      };
    }
    if (has("c++", "cpp")) {
      return {
        text: `Yes, Rajdeep knows C++. It is one of his core languages for foundational programming and software development.`
      };
    }

    // 5. Technologies / languages / skills
    if (has("skill", "technology", "technologies", "languages", "know", "stack", "tool")) {
      const skills = portfolioData.skills;
      return {
        text: `Rajdeep's technical capabilities include:\n\n• **Core Languages**: ${skills.languages.join(", ")}\n• **Frameworks & Tools**: ${skills.frameworks.join(", ")}\n• **AI / ML Integration**: ${skills.aiMl.join(", ")}\n• **Cloud & Infrastructure**: ${skills.cloudInfrastructure.join(", ")}`,
        actions: [
          { label: "Go to About Skills", actionType: "nav", payload: "about" }
        ]
      };
    }

    // 6. SYGNIFIX
    if (has("sygnifix")) {
      const proj = portfolioData.projects.find(p => p.title.toLowerCase().includes("sygnifix"));
      return {
        text: `**SYGNIFIX Solutions Platform** (founded by Rajdeep) is an autonomous SaaS architecture agency.\n\n• **Role**: Founder & Lead Architect\n• **Description**: ${proj?.desc}\n• **Tech Stack**: ${proj?.stack.join(", ")}`,
        actions: proj?.url ? [{ label: "View Project Live", actionType: "link", payload: proj.url }] : []
      };
    }

    // 7. AI/ML Projects / AI projects / OmniBiz / SentiCheck
    if (has("ai projects", "ml projects", "omnibiz", "senticheck", "sentiment")) {
      return {
        text: `Rajdeep has built several AI/ML projects:\n\n1. **OmniBiz AI Enterprise**: An AI-powered retail business dashboard utilizing Express.js, Claude API, and Google APIs.\n2. **SentiCheck Sentiment Analyzer**: A text classification utility leveraging Hugging Face APIs and modern dark developer styling.\n3. **SYGNIFIX Agentic Systems**: Custom LLM agents performing specialized autonomous work for client pipelines.`,
        actions: [
          { label: "Show Projects Section", actionType: "nav", payload: "projects" }
        ]
      };
    }

    // 8. Best projects / projects / built / recently
    if (has("project", "built", "created", "works", "portfolio site")) {
      return {
        text: `Rajdeep has developed multiple projects under the SYGNIFIX banner and individual hackathons, including:\n\n• **OmniBiz AI Enterprise** (MLHacks)\n• **SYGNIFIX Solutions Platform** (Agency SaaS)\n• **SentiCheck Sentiment Analyzer** (AI/ML)\n• **Meridian Estates Page** (Frontend UI/UX)\n\nHe focuses on high-performance web systems and generative AI orchestration.`,
        actions: [
          { label: "Go to Projects View", actionType: "nav", payload: "projects" }
        ]
      };
    }

    // 9. Hackathons
    if (has("hackathon", "mlhacks")) {
      return {
        text: `Rajdeep participated in **MLHacks** (an individual hackathon) where he engineered **OmniBiz AI Enterprise**—a retail dashboard with 6 AI modules—in just ~7 hours, leveraging Express.js, Claude API, and Google APIs.`
      };
    }

    // 10. Contact / Email / LinkedIn / GitHub / Social
    if (has("contact", "email", "reach", "message", "linkedin", "github", "twitter", "social", "instagram", "youtube")) {
      const social = portfolioData.socialLinks;
      const acts: Message['actions'] = [
        { label: "Contact Me", actionType: "nav", payload: "contact" }
      ];
      if (has("github")) {
        acts.push({ label: "View GitHub", actionType: "link", payload: social.github });
      } else if (has("linkedin")) {
        acts.push({ label: "View LinkedIn", actionType: "link", payload: social.linkedin });
      } else {
        acts.push({ label: "GitHub", actionType: "link", payload: social.github });
        acts.push({ label: "LinkedIn", actionType: "link", payload: social.linkedin });
      }

      return {
        text: `You can reach Rajdeep via:\n\n• **Email**: ${portfolioData.personal.email}\n• **GitHub**: ${social.github}\n• **LinkedIn**: ${social.linkedin}\n• **Twitter/X**: ${social.twitter}\n\nFeel free to dispatch a message payload directly on the Contact page!`,
        actions: acts
      };
    }

    // 11. Internship / hire / opportunity
    if (has("intern", "internship", "hire", "job", "opportunity", "hiring")) {
      return {
        text: `Rajdeep is currently available for internship opportunities! He is interested in AI/ML engineering, full-stack development, and software engineer positions.\n\nHe brings robust hands-on cloud skills (Oracle AI, OCI GenAI, Red Hat, GCP) and custom application delivery under SYGNIFIX.`,
        actions: [
          { label: "Contact Rajdeep", actionType: "nav", payload: "contact" }
        ]
      };
    }

    // 12. Startup / cofounder / collaboration
    if (has("startup", "cofounder", "collaborate", "collaboration", "contribute")) {
      return {
        text: `Rajdeep is highly interested in startup collaborations! With experience as the founder of SYGNIFIX and hosting developer meetups, he contributes expertise in:\n\n• AI/ML & LLM Agent integrations\n• Full-stack systems design\n• Rapid prototyping (built dashboards in ~7 hours)\n• Technical community building`,
        actions: [
          { label: "Collaborate", actionType: "nav", payload: "contact" }
        ]
      };
    }

    // 13. Why should I hire / contributions
    if (has("why should i hire", "hire him", "why hire", "contribute")) {
      return {
        text: `Why hire Rajdeep Patel?\n\n• **Strong DSA Skills**: Solid foundation in Java and C++ data structures and algorithms.\n• **AI Tool Skills**: Deep knowledge in Generative AI, LLM Prompt Engineering, Agentic AI, and APIs (Claude, Gemini, Hugging Face).\n• **Web Development Skills**: Proficient in building high-performance web systems (React, Express, Node, Next.js).\n• **Proven Builder**: Founded his own software agency, SYGNIFIX, and built OmniBiz AI in only 7 hours for a hackathon.\n• **Certified Expertise**: Microsoft Certified: Fabric Analytics Engineer Associate (DP-600), OCI Generative AI Professional, Oracle Agentic AI Foundations, Red Hat Linux.\n• **Community Leader**: Google Student Ambassador 2026 & Miro Meetup Ambassador.`,
        actions: [
          { label: "Contact Details", actionType: "nav", payload: "contact" }
        ]
      };
    }

    // Default fallback
    return {
      text: "I don't have that specific information in Rajdeep's portfolio yet, but you can explore his projects, capabilities, or send him a message directly."
    };
  };

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;
    
    playKeyClick();
    
    // Add user message
    const newUserMsg: Message = { sender: 'user', text: textToSend };
    setMessages(prev => [...prev, newUserMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const response = matchResponse(textToSend);
      const newBotMsg: Message = {
        sender: 'assistant',
        text: response.text,
        actions: response.actions
      };
      
      setIsTyping(false);
      setMessages(prev => [...prev, newBotMsg]);
      playSuccess();
    }, 800);
  };

  const handleRecruiterOption = (option: string) => {
    playEnterClick();
    const newUserMsg: Message = { sender: 'user', text: `Option: ${option}` };
    setMessages(prev => [...prev, newUserMsg]);
    setIsTyping(true);

    setTimeout(() => {
      let botResponse = '';
      let actionsList: Message['actions'] = [];

      switch (option) {
        case 'Internship':
          botResponse = `### 💼 Custom Internship Brief for Rajdeep Patel

• **Main Focus**: Seeking AI/ML Engineering or Full-Stack Web Development internships.
• **Technical Skills**: Java (DSA), Python, Express.js, React.js, Google Cloud, APIs.
• **Experience**: Founder of SYGNIFIX solutions, Google Student Ambassador 2026, Miro Meetup Ambassador.
• **Certifications**: Microsoft Certified: Fabric Analytics Engineer Associate (DP-600), OCI Generative AI Professional, Red Hat Linux Fundamentals.
• **Key Projects**: OmniBiz AI (built in 7 hours), SentiCheck Sentiment Analyzer.`;
          actionsList = [
            { label: "Hire Rajdeep", actionType: "nav", payload: "contact" },
            { label: "View GitHub", actionType: "link", payload: portfolioData.socialLinks.github }
          ];
          break;
        case 'Collaboration':
          botResponse = `### 🤝 Custom Collaboration Brief

• **Focus**: Highly interested in working on open-source products, advanced developer toolings, or custom agency setups.
• **Core Interests**: LLM Agentic pipelines, collaborative Miro workshop formats, and cloud systems automation.
• **Experience**: Led several community workshops as GSA 2026.`;
          actionsList = [
            { label: "Let's Collaborate", actionType: "nav", payload: "contact" }
          ];
          break;
        case 'Startup / Cofounder':
          botResponse = `### 🚀 Custom Startup Brief

• **Focus**: Rapid product building, automated outreach, outbound pipelines, and full-stack systems.
• **Highlights**:
  - Foundational experience founding SYGNIFIX agency.
  - Deep knowledge in Agentic AI, prompt flows, and SaaS loops.
  - Quick builder (capable of building live products in hours).
  - Strong community-building roots.`;
          actionsList = [
            { label: "Discuss Startup ideas", actionType: "nav", payload: "contact" }
          ];
          break;
        case 'Hackathon Teammate':
          botResponse = `### 🏆 Hackathon Teammate Brief

• **Focus**: Rapid prototyping, full-stack modules, AI agent integrations.
• **Proudes Hack**: Built the "OmniBiz AI" Kirana-store dashboard with 6 modules in ~7 hours for MLHacks.
• **Languages**: Java, Python, C++, Node.js.`;
          actionsList = [
            { label: "Partner Up", actionType: "nav", payload: "contact" }
          ];
          break;
        case 'Developer / Technical Work':
          botResponse = `### 👨‍💻 Developer & Technical Brief

• **Languages & Algortihms**: Strong in Java (DSA) & C++ fundamentals.
• **Web Frameworks**: Node.js, Express.js, React.js, HTML/CSS.
• **AI Orchestrations**: Claude API, Gemini API, Hugging Face, LLM prompt engineering.
• **Infrastructure**: Red Hat Linux fundamentals, Google Cloud, Azure Cloud.`;
          actionsList = [
            { label: "View Projects", actionType: "nav", payload: "projects" },
            { label: "Get in Touch", actionType: "nav", payload: "contact" }
          ];
          break;
      }

      setIsTyping(false);
      setMessages(prev => [...prev, {
        sender: 'assistant',
        text: botResponse,
        actions: actionsList
      }]);
      playSuccess();
    }, 850);
  };

  const handleActionClick = (actionType: 'link' | 'nav', payload: string) => {
    playEnterClick();
    if (actionType === 'link') {
      window.open(payload, '_blank', 'noopener,noreferrer');
    } else if (actionType === 'nav') {
      onViewChange(payload);
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <div className="fixed bottom-6 right-6 z-[100] flex items-center gap-3">
          {/* Popup Label */}
          <div 
            onClick={handleOpen}
            className="bg-[#060606]/90 border border-[#00f3ff]/40 text-[#00f3ff] text-[10px] font-mono font-bold tracking-widest px-3 py-1.5 rounded uppercase shadow-[0_0_15px_rgba(0,243,255,0.15)] cursor-pointer select-none animate-[pulse_2s_infinite]"
          >
            Ask Rajdeep 🤖
          </div>
          
          <button
            onClick={handleOpen}
            className="flex items-center justify-center w-14 h-14 bg-[#060606] border border-[#00f3ff] rounded-full text-[#00f3ff] hover:bg-[#00f3ff] hover:text-[#060606] transition-all duration-300 shadow-[0_0_20px_rgba(0,243,255,0.4)] hover:shadow-[0_0_30px_rgba(0,243,255,0.7)] group cursor-pointer"
            title="Ask Rajdeep 🤖"
          >
            <div className="relative">
              <Bot className="w-6 h-6 transition-transform group-hover:scale-110" />
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
            </div>
          </button>
        </div>
      )}

      {/* Modern Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-[100] w-[92vw] sm:w-[380px] h-[520px] bg-[#060606]/98 border border-[#00f3ff]/40 rounded-lg shadow-[0_0_40px_rgba(0,0,0,0.85),0_0_20px_rgba(0,243,255,0.15)] flex flex-col overflow-hidden animate-[line-fade-in_0.3s_ease-out_forwards] font-sans">
          
          {/* Header */}
          <div className="bg-[#0b0b0b] border-b border-white/5 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#00f3ff]/10 border border-[#00f3ff]/30 text-[#00f3ff]">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Ask Rajdeep 🤖</h3>
                <p className="text-[9px] text-[#8c8c8c] tracking-tight">Curious about my work? Ask me anything.</p>
              </div>
            </div>
            
            <button 
              onClick={handleClose}
              className="text-[#8c8c8c] hover:text-white hover:bg-white/5 p-1 rounded-sm transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin select-text bg-[#030303]/60">
            {messages.map((msg, index) => (
              <div 
                key={index}
                className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'assistant' && (
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#00f3ff]/10 border border-[#00f3ff]/20 text-[#00f3ff] flex items-center justify-center mt-0.5">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                )}
                
                <div className="space-y-2 max-w-[82%]">
                  <div className={`p-3 rounded-md text-xs leading-relaxed font-mono whitespace-pre-line border ${
                    msg.sender === 'user'
                      ? 'bg-[#00f3ff]/5 border-[#00f3ff]/25 text-[#00f3ff]'
                      : 'bg-white/[0.02] border-white/5 text-white/90'
                  }`}>
                    {msg.text}
                  </div>

                  {/* Actions buttons */}
                  {msg.actions && msg.actions.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {msg.actions.map((act, aIdx) => (
                        <button
                          key={aIdx}
                          onClick={() => handleActionClick(act.actionType, act.payload)}
                          className="px-2.5 py-1.5 border border-[#00f3ff]/30 hover:border-[#00f3ff] bg-[#00f3ff]/5 hover:bg-[#00f3ff]/15 text-[#00f3ff] text-[9px] font-bold rounded-sm tracking-wider uppercase flex items-center gap-1 transition-all duration-150 cursor-pointer"
                        >
                          {act.label} <ArrowUpRight className="w-2.5 h-2.5" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {msg.sender === 'user' && (
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-white/5 border border-white/10 text-white/60 flex items-center justify-center mt-0.5">
                    <User className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2.5 justify-start">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#00f3ff]/10 border border-[#00f3ff]/20 text-[#00f3ff] flex items-center justify-center mt-0.5 animate-pulse">
                  <Bot className="w-3.5 h-3.5" />
                </div>
                <div className="bg-white/[0.02] border-white/5 text-[#8c8c8c] p-3 rounded-md text-[10px] flex items-center gap-1.5">
                  <span className="animate-bounce">●</span>
                  <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>●</span>
                  <span className="animate-bounce" style={{ animationDelay: '0.4s' }}>●</span>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>



          {/* Quick suggestions */}
          <div className="px-4 py-2 flex gap-1.5 overflow-x-auto scrollbar-none border-t border-white/5 bg-[#050505] whitespace-nowrap">
            {suggestions.map((sug) => (
              <button
                key={sug}
                onClick={() => handleSendMessage(sug)}
                className="px-2.5 py-1 border border-white/5 hover:border-white/20 bg-white/[0.02] text-[#8c8c8c] hover:text-white text-[9px] rounded-sm transition-all duration-150 cursor-pointer font-mono"
              >
                {sug}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputText);
            }}
            className="border-t border-white/5 bg-[#0a0a0a] p-3 flex gap-2"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask me something about Rajdeep..."
              className="flex-1 bg-black/40 border border-white/10 focus:border-[#00f3ff]/50 rounded-sm text-xs text-white p-2 outline-none font-mono placeholder:text-[#505050]"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="bg-[#00f3ff]/10 hover:bg-[#00f3ff]/20 border border-[#00f3ff]/30 hover:border-[#00f3ff] text-[#00f3ff] w-9 h-9 flex items-center justify-center rounded-sm transition-colors cursor-pointer disabled:opacity-30 disabled:pointer-events-none"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}
    </>
  );
};
export default AskRajdeepChat;
