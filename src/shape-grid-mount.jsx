import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import ShapeGrid from './components/ShapeGrid.jsx';

function PortfolioShapeGridBg() {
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
    <ShapeGrid
      shape="square"
      direction="diagonal"
      lineColor="#2a2734"
      hoverColor="#ffffff"
      hoverFillColor="#ffffff"
      fillOpacity={0.18}
      cellSize={isCompact ? 34 : 40}
      speed={0.5}
      tiltX={0}
      tiltY={0}
      rainbow={false}
      radius={1.5}
      trail={0.6}
      glow={0.35}
      clickCascade
      fade={1}
    />
  );
}

export function mountShapeGrid(container) {
  if (!container) return () => {};
  const root = createRoot(container);
  root.render(<PortfolioShapeGridBg />);
  return () => {
    root.unmount();
  };
}
