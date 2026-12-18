import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import SwarmCursor from './components/SwarmCursor.jsx';

function PortfolioSwarmCursor() {
  const [isLight, setIsLight] = useState(() =>
    document.documentElement.classList.contains('light')
  );
  const [isCompact, setIsCompact] = useState(
    () => window.innerWidth < 768 || !(window.matchMedia?.('(pointer: fine)').matches)
  );

  useEffect(() => {
    const syncTheme = () => {
      setIsLight(document.documentElement.classList.contains('light'));
    };

    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const onResize = () => {
      setIsCompact(
        window.innerWidth < 768 || !(window.matchMedia?.('(pointer: fine)').matches)
      );
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, []);

  if (isCompact) return null;

  return (
    <SwarmCursor
      count={650}
      size={2.6}
      shape="dot"
      color={isLight ? '#7c3aed' : '#a855f7'}
      accentColor={isLight ? '#0284c7' : '#38bdf8'}
      spread={92}
      speed={1}
      swirl={0.65}
      tail={0.55}
      trail={0.65}
      wander={0.5}
      depth={0.7}
      targets="a, button, .magnetic, [data-swarm-target]"
      globalTargets
      idle="roam"
      clickEffect="burst"
      hideCursor={false}
      lightMode={isLight}
    />
  );
}

export function mountSwarmCursor(container) {
  if (!container) return () => {};
  const root = createRoot(container);
  root.render(<PortfolioSwarmCursor />);
  return () => {
    root.unmount();
  };
}
