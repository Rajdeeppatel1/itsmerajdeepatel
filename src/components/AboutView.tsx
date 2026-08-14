import React from 'react';
import { ExternalLink, Award, Calendar, BookOpen, Cpu } from 'lucide-react';

export const AboutView: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col lg:flex-row relative z-10 select-text text-left max-w-6xl mx-auto pt-6 pb-12 gap-8 lg:gap-16">
      
      {/* LEFT COLUMN: Sticky Profile Sidebar */}
      <div className="w-full lg:w-[38%] flex flex-col gap-6 lg:sticky lg:top-20 h-fit">
        {/* Animated Wireframe Sculpture Container */}
        <div className="relative border border-white/10 p-4 bg-white/[0.01] w-full aspect-square max-w-[280px] mx-auto lg:mx-0 flex items-center justify-center rounded-lg shadow-sm">
          <div className="w-20 h-20 relative flex items-center justify-center">
            {/* Spinning SVG wireframe geometry */}
            <svg className="w-24 h-24 text-[#00f3ff] animate-spin" viewBox="0 0 100 100" style={{ animationDuration: '14s' }}>
              <polygon points="50,15 90,38 90,72 50,90 10,72 10,38" fill="none" stroke="currentColor" strokeWidth="1.2" />
              <line x1="50" y1="15" x2="50" y2="90" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4" />
              <line x1="10" y1="38" x2="90" y2="72" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4" />
              <line x1="90" y1="38" x2="10" y2="72" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4" />
              <circle cx="50" cy="50" r="18" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2" />
            </svg>
          </div>
          <div className="absolute inset-0 border border-[#00f3ff]/5 animate-pulse pointer-events-none rounded-lg"></div>
        </div>

        {/* Profile Info Details */}
        <div className="space-y-4 text-center lg:text-left">
          <div className="space-y-1.5">
            <h2 
              className="text-2xl font-extrabold text-white uppercase tracking-[0.1em]"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Rajdeep Patel
            </h2>
            <p className="text-xs text-[#00f3ff] font-semibold tracking-wider font-mono">
              Founder: SYGNIFIX
            </p>
            <p className="text-[11px] text-white/50 font-light leading-relaxed">
              Google Student Ambassador 2026 <br />
              Miro Student Ambassador <br />
              B.Tech CSE (AI/ML) — Sem 4 @ TIT Bhopal
            </p>
          </div>

          <div className="w-full h-[1px] bg-white/5"></div>

          {/* Quick Specifications */}
          <div className="space-y-2 font-mono text-[9px] text-[#8c8c8c] tracking-widest leading-relaxed uppercase">
            <div>LOCATION: <span className="text-white">BHOPAL, MP, INDIA 🇮🇳</span></div>
            <div>EMAIL: <span className="text-white">patelrajdeep537@gmail.com</span></div>
            <div>CAMPUS: <span className="text-white">TIT (EXCELLENCE)</span></div>
            <div>STATUS: <span className="text-emerald-400 font-bold">LEARNING IN PUBLIC / AVAILABLE FOR HIRES</span></div>
          </div>

          <div className="w-full h-[1px] bg-white/5"></div>

          {/* Social Links */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 font-mono text-[9px] text-left max-w-[280px] mx-auto lg:mx-0">
            <a
              href="https://www.linkedin.com/in/rajdeep-patel-b80b85341"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00f3ff] hover:text-white hover:underline flex items-center gap-1 transition-colors duration-200"
            >
              LINKEDIN <ExternalLink className="w-2.5 h-2.5" />
            </a>
            <a
              href="https://github.com/Rajdeeppatel1"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00f3ff] hover:text-white hover:underline flex items-center gap-1 transition-colors duration-200"
            >
              GITHUB <ExternalLink className="w-2.5 h-2.5" />
            </a>
            <a
              href="https://x.com/Rajdeep5085348"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white hover:underline flex items-center gap-1 transition-colors duration-200"
            >
              TWITTER/X <ExternalLink className="w-2.5 h-2.5" />
            </a>
            <a
              href="https://youtube.com/@sygnifix"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white hover:underline flex items-center gap-1 transition-colors duration-200"
            >
              YOUTUBE <ExternalLink className="w-2.5 h-2.5" />
            </a>
            <a
              href="https://instagram.com/rajdeepatel.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white hover:underline flex items-center gap-1 transition-colors duration-200 col-span-2"
            >
              INSTAGRAM <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Scrollable Content Grid */}
      <div className="flex-1 space-y-12 max-h-[calc(100vh-160px)] lg:overflow-y-auto pr-0 lg:pr-4 scrollbar-thin">
        
        {/* Section 1: Who I am */}
        <section className="space-y-4 border-b border-white/5 pb-8">
          <h3 
            className="text-sm font-bold tracking-[0.25em] text-white uppercase flex items-center gap-2"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            <BookOpen className="w-4 h-4 text-[#00f3ff]" /> 01 / Who I am
          </h3>
          <div className="text-xs sm:text-sm font-light text-[#8c8c8c] space-y-4 leading-relaxed">
            <p>
              I am a B.Tech student specializing in Artificial Intelligence and Machine Learning (AI/ML) at <strong className="text-white">Technocrats Institute of Technology (TIT Excellence)</strong> in Bhopal, currently in Semester 4. I focus on bridging complex software engineering concepts with autonomous AI integrations and "Learning in Public."
            </p>
            <p>
              As the founder of <strong className="text-white underline decoration-[#00f3ff] decoration-2">SYGNIFIX</strong>, I direct a custom software agency building high-performance web systems, visual collaborations, and AI-driven automation routines. My goal is to make advanced tech solutions accessible and automated for growth-minded clients.
            </p>
            <p>
              I am also deeply involved in tech communities. As a selected <strong className="text-white">Google Student Ambassador (GSA 2026, GID: 2606)</strong> and <strong className="text-white">Miro Student Ambassador</strong>, I design, host, and facilitate tech meetups, visual collaboration jams, and AI developer workshops on my campus and in the greater Bhopal tech ecosystem.
            </p>
          </div>
        </section>

        {/* Section 2: Certifications */}
        <section className="space-y-4 border-b border-white/5 pb-8">
          <h3 
            className="text-sm font-bold tracking-[0.25em] text-white uppercase flex items-center gap-2"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            <Award className="w-4 h-4 text-[#00f3ff]" /> 02 / Certifications
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border border-white/5 bg-white/[0.01] p-4 rounded-sm flex flex-col justify-between hover:border-[#00f3ff]/30 transition-all">
              <span className="text-[9px] font-mono text-[#00f3ff] uppercase tracking-wider">Oracle Cloud Infrastructure</span>
              <h4 className="text-xs font-bold text-white mt-1 uppercase">Oracle AI Foundations Associate</h4>
            </div>
            
            <div className="border border-white/5 bg-white/[0.01] p-4 rounded-sm flex flex-col justify-between hover:border-[#00f3ff]/30 transition-all">
              <span className="text-[9px] font-mono text-[#00f3ff] uppercase tracking-wider">Oracle Professional</span>
              <h4 className="text-xs font-bold text-white mt-1 uppercase">OCI Generative AI Professional</h4>
            </div>

            <div className="border border-white/5 bg-white/[0.01] p-4 rounded-sm flex flex-col justify-between hover:border-[#00f3ff]/30 transition-all">
              <span className="text-[9px] font-mono text-[#00f3ff] uppercase tracking-wider">Oracle Agentic</span>
              <h4 className="text-xs font-bold text-white mt-1 uppercase">Oracle Agentic AI Foundations</h4>
            </div>

            <div className="border border-white/5 bg-white/[0.01] p-4 rounded-sm flex flex-col justify-between hover:border-[#00f3ff]/30 transition-all">
              <span className="text-[9px] font-mono text-[#00f3ff] uppercase tracking-wider">Red Hat Enterprise Linux</span>
              <h4 className="text-xs font-bold text-white mt-1 uppercase">Red Hat Linux Fundamentals (RH104)</h4>
            </div>

            <div className="border border-white/5 bg-white/[0.01] p-4 rounded-sm flex flex-col justify-between hover:border-[#00f3ff]/30 transition-all">
              <span className="text-[9px] font-mono text-[#00f3ff] uppercase tracking-wider">Microsoft Certified</span>
              <h4 className="text-xs font-bold text-white mt-1 uppercase">Microsoft Certified: Fabric Analytics Engineer Associate (DP-600)</h4>
            </div>

            <div className="border border-white/5 bg-white/[0.01] p-4 rounded-sm flex flex-col justify-between hover:border-[#00f3ff]/30 transition-all sm:col-span-2">
              <span className="text-[9px] font-mono text-[#00f3ff] uppercase tracking-wider">Google Cloud Platform</span>
              <h4 className="text-xs font-bold text-white mt-1 uppercase">Google Cloud Arcade Novice (Completed Labs + Swags)</h4>
            </div>
          </div>
        </section>

        {/* Section 3: Experience Timeline */}
        <section className="space-y-5 border-b border-white/5 pb-8">
          <h3 
            className="text-sm font-bold tracking-[0.25em] text-white uppercase flex items-center gap-2"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            <Calendar className="w-4 h-4 text-[#00f3ff]" /> 03 / Activity Log
          </h3>
          
          <div className="space-y-6 relative border-l border-white/10 pl-5 ml-2.5">
            {/* Timeline item 1 */}
            <div className="relative space-y-1.5">
              <span className="absolute -left-[26px] top-1.5 w-3 h-3 rounded-full bg-[#00f3ff] border-2 border-[#060606]"></span>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center text-xs">
                <span className="font-bold text-white uppercase">Presented AI Revolution & Attended local meets</span>
                <span className="text-[#8c8c8c] font-mono text-[10px]">JUNE 2026</span>
              </div>
              <div className="text-[10px] text-[#00f3ff] font-medium tracking-wider">CAPGEMINI CODEXPERIENCE LAB / MICROSOFT LOCALHOST</div>
              <p className="text-xs text-[#8c8c8c] font-light leading-relaxed">
                Presented "The AI Revolution" at Capgemini Lab in college. Attended deep-dive sessions at Microsoft Build / Localhost Bhopal (AI Agents, GitHub Copilot, Azure Cloud) and pitched SYGNIFIX at Miro Build Day.
              </p>
            </div>

            {/* Timeline item 2 */}
            <div className="relative space-y-1.5">
              <span className="absolute -left-[26px] top-1.5 w-3 h-3 rounded-full bg-white/40 border-2 border-[#060606]"></span>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center text-xs">
                <span className="font-bold text-white uppercase">Google Ambassador & Built OmniBiz AI</span>
                <span className="text-[#8c8c8c] font-mono text-[10px]">MAY 2026</span>
              </div>
              <div className="text-[10px] text-white/50 font-medium tracking-wider">GSA INDIA / MLHACKS</div>
              <p className="text-xs text-[#8c8c8c] font-light leading-relaxed">
                Officially onboarded as Google Student Ambassador 2026. Built "OmniBiz AI" dashboard in ~7 hours for MLHacks individual hackathon, utilizing Google APIs.
              </p>
            </div>

            {/* Timeline item 3 */}
            <div className="relative space-y-1.5">
              <span className="absolute -left-[26px] top-1.5 w-3 h-3 rounded-full bg-white/40 border-2 border-[#060606]"></span>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center text-xs">
                <span className="font-bold text-white uppercase">Google Cloud Arcade Completion</span>
                <span className="text-[#8c8c8c] font-mono text-[10px]">APRIL 2026</span>
              </div>
              <div className="text-[10px] text-white/50 font-medium tracking-wider">GOOGLE CLOUD SYSTEMS</div>
              <p className="text-xs text-[#8c8c8c] font-light leading-relaxed">
                Completed hands-on labs for Google Cloud Arcade Novice, gaining cloud infrastructure experience and program rewards.
              </p>
            </div>

            {/* Timeline item 4 */}
            <div className="relative space-y-1.5">
              <span className="absolute -left-[26px] top-1.5 w-3 h-3 rounded-full bg-[#00f3ff] border-2 border-[#060606]"></span>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center text-xs">
                <span className="font-bold text-white uppercase">Foundations & Agency Pitches</span>
                <span className="text-[#8c8c8c] font-mono text-[10px]">MARCH 2026</span>
              </div>
              <div className="text-[10px] text-[#00f3ff] font-medium tracking-wider">RAJDEEP TECH EDUCATION / SYGNIFIX CLIENTS</div>
              <p className="text-xs text-[#8c8c8c] font-light leading-relaxed">
                Completed HTML modules for the public education tracker and pitched SYGNIFIX custom software configurations for local client pipelines.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Tech Stack Capabilities */}
        <section className="space-y-4 pb-4">
          <h3 
            className="text-sm font-bold tracking-[0.25em] text-white uppercase flex items-center gap-2"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            <Cpu className="w-4 h-4 text-[#00f3ff]" /> 04 / Capabilities
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs font-mono">
            {/* Programming Languages */}
            <div className="border border-[#00f3ff]/20 p-4 rounded bg-white/[0.01]">
              <div className="text-[#00f3ff] font-semibold mb-2 uppercase tracking-wider text-[10px]">Core Languages</div>
              <div className="flex flex-wrap gap-1.5">
                {['Java (DSA)', 'C++', 'Python', 'HTML', 'CSS', 'JavaScript (In progress)'].map((tag) => (
                  <span key={tag} className="px-2 py-0.5 border border-[#00f3ff]/20 rounded-sm text-[9px] text-white">{tag}</span>
                ))}
              </div>
            </div>

            {/* Development Core */}
            <div className="border border-white/5 p-4 rounded bg-white/[0.01]">
              <div className="text-[#00f3ff] font-semibold mb-2 uppercase tracking-wider text-[10px]">Frameworks & Tools</div>
              <div className="flex flex-wrap gap-1.5">
                {['Express.js', 'Node.js', 'React.js', 'Three.js', 'Tailwind CSS', 'Miro (Visual Collab)'].map((tag) => (
                  <span key={tag} className="px-2 py-0.5 border border-white/10 rounded-sm text-[9px] text-[#8c8c8c]">{tag}</span>
                ))}
              </div>
            </div>

            {/* AI integrations */}
            <div className="border border-white/5 p-4 rounded bg-white/[0.01]">
              <div className="text-[#00f3ff] font-semibold mb-2 uppercase tracking-wider text-[10px]">AI / ML Integration</div>
              <div className="flex flex-wrap gap-1.5">
                {['Claude API', 'Gemini API', 'Hugging Face API', 'AI Agents', 'LLM Prompt Engineering', 'Agentic AI'].map((tag) => (
                  <span key={tag} className="px-2 py-0.5 border border-white/10 rounded-sm text-[9px] text-[#8c8c8c]">{tag}</span>
                ))}
              </div>
            </div>

            {/* Cloud & Systems */}
            <div className="border border-white/5 p-4 rounded bg-white/[0.01]">
              <div className="text-[#00f3ff] font-semibold mb-2 uppercase tracking-wider text-[10px]">Cloud & Infrastructure</div>
              <div className="flex flex-wrap gap-1.5">
                {['Google Cloud Platform', 'Azure Cloud', 'Red Hat Linux', 'Git / GitHub', 'VS Code', 'Google APIs'].map((tag) => (
                  <span key={tag} className="px-2 py-0.5 border border-white/10 rounded-sm text-[9px] text-[#8c8c8c]">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutView;
