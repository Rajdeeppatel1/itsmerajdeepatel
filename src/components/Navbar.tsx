import React from 'react';
import { useSound } from '../hooks/useSound';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';

interface NavbarProps {
  currentView: string;
  onViewChange: (view: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onViewChange }) => {
  const { playKeyClick, toggleMute, muted } = useSound();

  const handleNavClick = (view: string) => {
    playKeyClick();
    onViewChange(view);
  };

  const navItems = ['home', 'about', 'projects', 'highlights', 'contact'];

  return (
    <header className="fixed top-0 left-0 w-full h-14 bg-[#060606]/85 border-b border-white/5 px-6 sm:px-10 flex justify-between items-center z-50 text-[10px] font-mono select-none">
      {/* Brand logo */}
      <div 
        onClick={() => handleNavClick('home')}
        className="flex items-center gap-2 text-white font-bold tracking-[0.25em] cursor-pointer hover:opacity-80 transition-opacity"
      >
        <Sparkles className="w-3.5 h-3.5 text-[#00f3ff]" />
        <span style={{ fontFamily: "'Syne', sans-serif" }}>RAJDEEP PATEL</span>
      </div>

      {/* Nav Menu Links */}
      <nav className="flex items-center gap-5 sm:gap-8">
        <ul className="flex items-center gap-4 sm:gap-6 list-none p-0 m-0">
          {navItems.map((item) => (
            <li key={item}>
              <button
                onClick={() => handleNavClick(item)}
                className={`bg-transparent border-none font-bold tracking-[0.2em] cursor-pointer uppercase transition-colors duration-150 ${
                  currentView === item
                    ? 'text-[#00f3ff]'
                    : 'text-[#8c8c8c] hover:text-white'
                }`}
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>

        <span className="w-[1px] h-3 bg-white/10 hidden sm:inline-block"></span>

        {/* Global Speaker Icon */}
        <button
          onClick={toggleMute}
          className="flex items-center gap-1 text-[#8c8c8c] hover:text-white bg-transparent border-none cursor-pointer font-bold tracking-[0.1em] text-[9px]"
          title={muted ? 'Unmute Systems' : 'Mute Systems'}
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          <span className="hidden md:inline">{muted ? 'MUTED' : 'AUDIO'}</span>
        </button>
      </nav>
    </header>
  );
};
export default Navbar;
