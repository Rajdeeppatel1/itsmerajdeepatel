import React from 'react';
import { ExternalLink } from 'lucide-react';

export const ProjectsView: React.FC = () => {
  const projectsList = [
    {
      num: '01',
      title: 'OmniBiz AI Enterprise',
      role: 'Lead Full-stack Developer',
      desc: 'Premium AI-powered business dashboard for small retail (kirana) stores built in ~7 hours for MLHacks individual hackathon. Includes 6 AI modules, utilizing Express.js, Claude API, and Hinglish prompts, powered by Google APIs.',
      stack: ['EXPRESS.JS', 'CLAUDE API', 'GOOGLE APIS', 'NODE.JS', 'HINGLISH PROMPTING'],
      url: 'https://github.com/Rajdeeppatel1',
      status: 'LIVE',
    },
    {
      num: '02',
      title: 'SYGNIFIX Solutions Platform',
      role: 'Founder & Lead Architect',
      desc: 'Autonomous SaaS architectures providing custom client telemetry, automated growth loops, outbound sales orchestration, and custom LLM agent systems serving as virtual employees.',
      stack: ['REACT', 'NEXT.JS', 'EXPRESS', 'CLAUDE API', 'API INTEGRATIONS'],
      url: 'https://sygnifix.vercel.app',
      status: 'LIVE',
    },
    {
      num: '03',
      title: 'SentiCheck Sentiment Analyzer',
      role: 'AI/ML Engineer',
      desc: 'A sentiment analysis tool designed with a dark developer UI, leveraging Hugging Face APIs to classify textual datasets with high accuracy.',
      stack: ['HUGGING FACE API', 'JAVASCRIPT', 'DARK UI', 'NLP', 'MODEL INFERENCE'],
      status: 'PRODUCTION',
    },
    {
      num: '04',
      title: 'Meridian Estates Page',
      role: 'Frontend UI/UX Developer',
      desc: 'A premium, high-converting real estate landing page featuring custom layouts, sleek animations, and responsive components built for luxury markets.',
      stack: ['HTML', 'VANILLA CSS', 'JAVASCRIPT', 'AESTHETIC CSS', 'RESPONSIVE'],
      status: 'LIVE',
    },
    {
      num: '05',
      title: 'Personal AI Portfolio Hub',
      role: 'Core Developer',
      desc: 'Live interactive portfolio website tracking professional milestones, Google Student & Miro Meetup Ambassador updates, and software architectures.',
      stack: ['HTML', 'CSS', 'JAVASCRIPT', 'THREE.JS', 'VITE.JS'],
      url: 'https://rajdeeppatel1.github.io/.aiportfolio/',
      status: 'LIVE',
    },
    {
      num: '06',
      title: 'Rajdeep Tech Education',
      role: 'Tech Educator & Organizer',
      desc: 'Learning and resource tracker supporting student developers with tutorials on cloud computing certifications, Linux administration, and ambassador programs.',
      stack: ['HTML', 'VANILLA CSS', 'STATIC ROUTING', 'GIT', 'COMMUNITY LECTURES'],
      url: 'https://rajdeeppatel1.github.io/Rajdeep-Tech-Education/',
      status: 'COMMUNITY',
    },
  ];

  return (
    <div className="w-full h-full relative z-10 text-left max-w-6xl mx-auto pt-6 pb-12 select-text font-sans">
      <div className="hud-grid"></div>
      
      <div className="space-y-6 mb-10">
        <h2 
          className="text-2xl font-extrabold text-white tracking-[0.25em] uppercase border-b border-white/5 pb-3"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          Selected Works
        </h2>
        <p className="text-xs sm:text-sm text-[#8c8c8c] font-light max-w-xl leading-relaxed">
          A selection of AI dashboards, developer toolings, cloud resources, and client solutions engineered under the SYGNIFIX agency banner.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projectsList.map((project) => (
          <div 
            key={project.num}
            className="border border-white/5 hover:border-[#00f3ff]/40 p-6 rounded bg-white/[0.01] flex flex-col justify-between h-[360px] transition-all duration-300 hover:shadow-[0_15px_30px_rgba(0,0,0,0.5)] group"
          >
            <div className="space-y-4">
              {/* Index & Status */}
              <div className="flex justify-between items-center text-[10px] font-mono tracking-widest text-[#505050]">
                <span>{project.num} // PROJECT</span>
                <span className={`px-1.5 py-0.5 rounded-sm border ${
                  project.status === 'LIVE' 
                    ? 'border-[#00f3ff]/20 text-[#00f3ff] bg-[#00f3ff]/5' 
                    : project.status === 'COMMUNITY'
                    ? 'border-emerald-500/25 text-emerald-400 bg-emerald-950/10'
                    : 'border-white/10 text-white/40'
                }`}>
                  {project.status}
                </span>
              </div>

              {/* Title & Role */}
              <div className="space-y-1">
                <h3 
                  className="text-base font-bold text-white uppercase tracking-wide group-hover:text-[#00f3ff] transition-colors"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  {project.title}
                </h3>
                <p className="text-[10px] text-white/50 tracking-wider uppercase font-mono">{project.role}</p>
              </div>

              {/* Description */}
              <p className="text-xs text-[#8c8c8c] font-light leading-relaxed line-clamp-4">
                {project.desc}
              </p>
            </div>

            {/* Footer stack and URL */}
            <div className="space-y-3 pt-4 border-t border-white/5">
              {/* Technology log list */}
              <div className="flex flex-wrap gap-1 max-h-12 overflow-hidden">
                {project.stack.slice(0, 4).map((tech) => (
                  <span key={tech} className="text-[8px] font-mono bg-white/[0.02] border border-white/5 px-1 py-0.5 rounded-sm text-white/40">
                    {tech}
                  </span>
                ))}
                {project.stack.length > 4 && (
                  <span className="text-[8px] font-mono text-white/20">+{project.stack.length - 4} MORE</span>
                )}
              </div>

              {/* Link */}
              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[9px] font-mono tracking-widest text-white hover:text-[#00f3ff] transition-colors uppercase pt-1"
                >
                  Visit Project <ExternalLink className="w-3 h-3" />
                </a>
              ) : (
                <div className="text-[8px] font-mono tracking-widest text-[#505050] uppercase pt-1.5 select-none">
                  PROPRIETARY SYSTEMS
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsView;
