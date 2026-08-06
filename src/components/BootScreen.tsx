import React, { useState, useEffect } from 'react';
import { useSound } from '../hooks/useSound';

interface BootScreenProps {
  onBootComplete: () => void;
}

export const BootScreen: React.FC<BootScreenProps> = ({ onBootComplete }) => {
  const { playKeyClick, playBoot, playSuccess } = useSound();
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('INITIALIZING DATABASE SYSTEMS...');
  const [isReady, setIsReady] = useState(false);

  const statusPhrases = [
    'CONNECTING INTEGRATED DATA APIS...',
    'ESTABLISHING SYGNIFIX MAIN GATEWAY...',
    'FETCHING REPOSITORY DATA LOGS...',
    'RESOLVING 3D CYBER RACER PHYSICS...',
    'BYPASSING SECURITY CLEARANCE FIRES...',
    'SYSTEM DECRYPTION COMPLETED.',
  ];

  // Progress counter loop
  useEffect(() => {
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 6) + 2;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        playSuccess();
        setIsReady(true);
      }
      setProgress(currentProgress);

      // Cycle status text based on progress thresholds
      const phraseIdx = Math.min(
        Math.floor((currentProgress / 100) * statusPhrases.length),
        statusPhrases.length - 1
      );
      setStatusText(statusPhrases[phraseIdx]);
      
      if (Math.random() > 0.4) {
        playKeyClick();
      }
    }, 90);

    return () => clearInterval(interval);
  }, []);

  const handleEnter = () => {
    playBoot();
    onBootComplete();
  };

  return (
    <div className="w-full h-screen bg-[#060606] flex flex-col items-center justify-center p-6 select-none relative font-sans">
      <div className="hud-grid"></div>
      
      <div className="orb-loader-container z-10 text-center space-y-6">
        {/* Stéphane-style Glowing Metal/Glass Orb Loader */}
        <div className="flex justify-center">
          <div className="orb-loader"></div>
        </div>

        {/* Progress & Status Indicators */}
        <div className="space-y-2">
          <div 
            className="text-4xl font-extrabold tracking-widest text-white font-mono"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            {progress}%
          </div>
          <div className="text-[10px] tracking-[0.25em] text-[#8c8c8c] font-mono h-4 uppercase">
            {statusText}
          </div>
        </div>

        {/* Enter Action */}
        <div className="pt-8 h-16 flex items-center justify-center">
          {isReady ? (
            <button
              onClick={handleEnter}
              className="px-8 py-3 bg-transparent border border-white text-white hover:border-[#00f3ff] hover:text-[#00f3ff] font-bold text-xs tracking-[0.25em] uppercase cursor-pointer transition-all duration-300 rounded-sm hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(255,255,255,0.02)] hover:shadow-[0_0_20px_rgba(0,243,255,0.2)]"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Enter Experience
            </button>
          ) : (
            <div className="text-[10px] tracking-[0.15em] text-emerald-500/40 font-mono animate-pulse">
              SYNCING WITH REMOTE MAINFRAME...
            </div>
          )}
        </div>
      </div>

      {/* Subtle branding coordinates at bottom corners */}
      <div className="absolute bottom-6 left-6 font-mono text-[9px] text-[#505050] tracking-widest">
        SYS.LOC: 50.8503° N, 4.3517° E
      </div>
      <div className="absolute bottom-6 right-6 font-mono text-[9px] text-[#505050] tracking-widest">
        SYGNIFIX MAINFRAME v2.1.0
      </div>
    </div>
  );
};
export default BootScreen;
