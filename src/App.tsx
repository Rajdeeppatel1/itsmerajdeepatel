import React, { useState, useEffect, useRef } from 'react';
import { MatrixBackground } from './components/MatrixBackground';
import { BootScreen } from './components/BootScreen';
import { Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { AboutView } from './components/AboutView';
import { ProjectsView } from './components/ProjectsView';
import { ContactView } from './components/ContactView';
import { HighlightsView } from './components/HighlightsView';
import { AskRajdeepChat } from './components/AskRajdeepChat';

export const App: React.FC = () => {
  const [bootComplete, setBootComplete] = useState(false);
  const [currentView, setCurrentView] = useState('home');

  // Custom Cursor Refs
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  // Custom Cursor Physics & Hover Scaling
  useEffect(() => {
    if (!bootComplete) return;

    let mouseX = 0;
    let mouseY = 0;
    let followerX = 0;
    let followerY = 0;
    let animId: number;

    const handleMouseMoveCursor = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (cursorRef.current) {
        cursorRef.current.style.left = `${mouseX}px`;
        cursorRef.current.style.top = `${mouseY}px`;
      }
    };

    const updateFollower = () => {
      // Spring interpolation
      followerX += (mouseX - followerX) * 0.14;
      followerY += (mouseY - followerY) * 0.14;
      if (followerRef.current) {
        followerRef.current.style.left = `${followerX}px`;
        followerRef.current.style.top = `${followerY}px`;
      }
      animId = requestAnimationFrame(updateFollower);
    };

    window.addEventListener('mousemove', handleMouseMoveCursor);
    updateFollower();

    // Hover triggers for interactive items
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('button') || 
        target.closest('a') ||
        target.classList.contains('cursor-pointer') ||
        target.closest('.cursor-pointer')
      ) {
        document.body.classList.add('cursor-hover');
      } else {
        document.body.classList.remove('cursor-hover');
      }
    };
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMoveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animId);
    };
  }, [bootComplete]);

  if (!bootComplete) {
    return <BootScreen onBootComplete={() => setBootComplete(true)} />;
  }

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#060606] text-[#8c8c8c]">
      
      {/* Custom Cursor Dot & Follower Ring */}
      <div ref={cursorRef} className="custom-cursor hidden sm:block"></div>
      <div ref={followerRef} className="custom-cursor-follower hidden sm:block"></div>

      {/* Ambient Vignette shading */}
      <div className="crt-effects"></div>

      {/* 3D Morphing Geometric background */}
      <MatrixBackground />

      {/* Minimal Header Navigation */}
      <Navbar currentView={currentView} onViewChange={setCurrentView} />

      {/* Content Canvas */}
      <main className="w-full h-full pt-20 pb-16 px-6 sm:px-12 relative z-20 overflow-y-auto">
        <div className="hud-grid"></div>

        {/* View Router */}
        <div className="w-full h-full flex flex-col justify-center animate-[line-fade-in_0.6s_ease-out_forwards]">
          {currentView === 'home' && (
            <HomeView onDiscover={() => setCurrentView('about')} />
          )}
          {currentView === 'about' && (
            <AboutView />
          )}
          {currentView === 'projects' && (
            <ProjectsView />
          )}
          {(currentView === 'highlights' || currentView === 'gallery') && (
            <HighlightsView />
          )}
          {currentView === 'contact' && (
            <ContactView />
          )}
        </div>
      </main>

      {/* Ask Rajdeep AI Portfolio Assistant Chatbot */}
      <AskRajdeepChat currentView={currentView} onViewChange={setCurrentView} />

      {/* Minimal footer branding details */}
      <footer className="fixed bottom-0 left-0 w-full h-10 border-t border-white/5 bg-[#060606]/85 px-6 sm:px-12 flex justify-between items-center z-50 text-[8px] font-mono select-none tracking-wider text-[#505050]">
        <div>
          © 2026 RAJDEEP PATEL. ALL RIGHTS SECURED.
        </div>
        <div className="hidden sm:block">
          MADE IN COLLABORATION WITH ANTIGRAVITY AI
        </div>
        <div>
          SYS.STATUS: ONLINE
        </div>
      </footer>
    </div>
  );
};
export default App;
