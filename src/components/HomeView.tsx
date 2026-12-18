import React from 'react';
import { InteractiveHead } from './InteractiveHead';

interface HomeViewProps {
  onDiscover: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onDiscover }) => {
  return (
    <div className="w-full h-full flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12 relative z-10 max-w-6xl mx-auto py-6">
      {/* HUD coordinates */}
      <div className="absolute top-2 left-0 font-mono text-[8px] text-[#505050] tracking-widest hidden md:block">
        PORTFOLIO SYSTEM // INITIALIZED // RAJDEEP_PATEL.DAT
      </div>

      {/* Left side: Hero Text Content */}
      <div className="flex-1 text-center lg:text-left space-y-6 select-text max-w-2xl lg:max-w-none">
        <div className="space-y-4">
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 border border-[#00f3ff]/20 bg-[#00f3ff]/5 rounded-full text-[9px] font-mono tracking-widest text-[#00f3ff] uppercase animate-pulse">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00f3ff]"></span>
            Learning in Public
          </div>
          
          <h1 
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-[0.05em] leading-none uppercase"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Rajdeep Patel
          </h1>
          
          <p 
            className="text-[10px] sm:text-xs font-semibold text-[#00f3ff] tracking-[0.2em] uppercase font-mono"
          >
            AI/ML Student | Founder @SYGNIFIX | Google Student &amp; Miro Meetup Ambassador
          </p>

          <p className="text-xs sm:text-sm text-[#8c8c8c] font-light leading-relaxed max-w-xl mx-auto lg:mx-0">
            I am a student developer specializing in Artificial Intelligence and Machine Learning (AI/ML) at <strong className="text-white font-semibold">TIT Bhopal</strong>. As the founder of <strong className="text-white font-semibold">Sygnifix</strong>, I engineer high-performance web solutions, automation loops, growth pipelines, and autonomous AI agents.
          </p>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
          <button
            onClick={onDiscover}
            className="px-8 py-3 bg-transparent border border-white hover:border-[#00f3ff] hover:text-[#00f3ff] text-white font-bold text-xs tracking-[0.2em] uppercase cursor-pointer transition-all duration-300 rounded-sm hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(255,255,255,0.01)]"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Explore Biography
          </button>
        </div>
      </div>

      {/* Right side: 3D Mouse Tracking Head */}
      <div className="flex-1 w-full max-w-[320px] sm:max-w-[400px] lg:max-w-md aspect-square flex items-center justify-center relative">
        <div className="absolute inset-0 bg-gradient-to-tr from-[#00f3ff]/5 to-[#ff007f]/5 blur-3xl rounded-full opacity-35 animate-pulse"></div>
        {/* Hologram frame border lines */}
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white/10"></div>
        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-white/10"></div>
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-white/10"></div>
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white/10"></div>
        
        {/* Hologram details */}
        <div className="absolute top-3 right-4 font-mono text-[7px] text-[#505050] tracking-widest hidden sm:block">
          SYS.MODEL: LEE_PERRY_SMITH
        </div>
        <div className="absolute bottom-3 left-4 font-mono text-[7px] text-[#505050] tracking-widest hidden sm:block">
          ROT.MATRIX: Cursor-coupled
        </div>
        
        <InteractiveHead />
      </div>

      <div className="absolute bottom-2 right-0 font-mono text-[8px] text-[#505050] tracking-widest hidden md:block">
        BUILD V2.1.0 // CLONE REF: STEPHANEWILLEMS.BE
      </div>
    </div>
  );
};

export default HomeView;
