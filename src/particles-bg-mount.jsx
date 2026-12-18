import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import Particles from './components/Particles.jsx';

function PortfolioParticlesBg() {
  const [isLight, setIsLight] = useState(() =>
    document.documentElement.classList.contains('light')
  );
  const [isCompact, setIsCompact] = useState(() => window.innerWidth < 768);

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
      setIsCompact(window.innerWidth < 768);
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, []);

  if (isLight) return null;

  return (
    <Particles
      particleCount={isCompact ? 50 : 180}
      particleSpread={10}
      speed={isCompact ? 0.05 : 0.08}
      particleColors={['#ffffff']}
      moveParticlesOnHover={!isCompact}
      particleHoverFactor={0.5}
      alphaParticles={!isCompact}
      particleBaseSize={isCompact ? 75 : 95}
      sizeRandomness={1}
      cameraDistance={20}
      pixelRatio={isCompact ? 1 : undefined}
      glow={isCompact ? 0 : 0.45}
      twinkle={isCompact ? 0.15 : 0.35}
      hoverEffect="parallax"
      clickBurst={false}
      opacity={0.75}
    />
  );
}

export function mountParticlesBg(container) {
  if (!container) return () => {};
  const root = createRoot(container);
  root.render(<PortfolioParticlesBg />);
  return () => {
    root.unmount();
  };
}
