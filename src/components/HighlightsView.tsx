import React, { useState, useEffect, useCallback } from 'react';
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  MapPin, 
  Calendar, 
  UserCheck, 
  Maximize2,
  Camera,
  Image as ImageIcon
} from 'lucide-react';
import { galleryData, GALLERY_CATEGORIES, GalleryCategory, GalleryItem } from '../data/galleryData';
import { useSound } from '../hooks/useSound';

export const HighlightsView: React.FC = () => {
  const { playKeyClick, playEnterClick } = useSound();
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Touch swipe state for mobile Lightbox
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);

  // Filter items based on selected category
  const filteredItems = activeCategory === 'All'
    ? galleryData
    : galleryData.filter(item => item.category === activeCategory);

  const handleFilterClick = (cat: GalleryCategory) => {
    playKeyClick();
    setActiveCategory(cat);
  };

  const openLightbox = (index: number) => {
    playEnterClick();
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    playKeyClick();
    setLightboxIndex(null);
  }, [playKeyClick]);

  const prevLightboxItem = useCallback(() => {
    if (lightboxIndex === null) return;
    playKeyClick();
    setLightboxIndex((prev) => (prev !== null ? (prev - 1 + filteredItems.length) % filteredItems.length : 0));
  }, [lightboxIndex, filteredItems.length, playKeyClick]);

  const nextLightboxItem = useCallback(() => {
    if (lightboxIndex === null) return;
    playKeyClick();
    setLightboxIndex((prev) => (prev !== null ? (prev + 1) % filteredItems.length : 0));
  }, [lightboxIndex, filteredItems.length, playKeyClick]);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevLightboxItem();
      if (e.key === 'ArrowRight') nextLightboxItem();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, closeLightbox, prevLightboxItem, nextLightboxItem]);

  // Handle image load error (switch to sleek placeholder SVG)
  const handleImageError = (id: string) => {
    setFailedImages(prev => ({ ...prev, [id]: true }));
  };

  // Mobile Swipe Handlers for Lightbox
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStartX || !touchEndX) return;
    const distance = touchStartX - touchEndX;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      nextLightboxItem();
    } else if (isRightSwipe) {
      prevLightboxItem();
    }

    setTouchStartX(null);
    setTouchEndX(null);
  };

  // Helper for bento grid class names based on size
  const getBentoSpanClass = (size?: GalleryItem['size']) => {
    switch (size) {
      case 'large':
        return 'md:col-span-2 md:row-span-2 h-[380px] md:h-[460px]';
      case 'tall':
        return 'md:col-span-1 md:row-span-2 h-[380px] md:h-[460px]';
      case 'wide':
        return 'md:col-span-2 md:row-span-1 h-[220px]';
      case 'medium':
      case 'small':
      default:
        return 'md:col-span-1 md:row-span-1 h-[220px]';
    }
  };

  // Category counts indicator helper
  const getCategoryCount = (cat: GalleryCategory) => {
    if (cat === 'All') return galleryData.length;
    return galleryData.filter(i => i.category === cat).length;
  };

  const currentLightboxItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div className="w-full h-full relative z-10 text-left max-w-6xl mx-auto pt-4 pb-16 select-text font-sans">
      <div className="hud-grid"></div>

      {/* Section Header */}
      <div className="space-y-3 mb-8">
        <div className="flex items-center justify-between border-b border-white/5 pb-3">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-[#00f3ff] animate-pulse" />
            <h2 
              className="text-2xl sm:text-3xl font-extrabold text-white tracking-[0.25em] uppercase"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Gallery
            </h2>
          </div>
          <span className="text-[10px] font-mono tracking-widest text-[#505050] uppercase hidden sm:inline-block">
            // HIGHLIGHTS & COMMUNITY JOURNEY
          </span>
        </div>

        <p className="text-xs sm:text-sm text-[#8c8c8c] font-light max-w-2xl leading-relaxed">
          A few moments from my journey in tech, communities & events.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 scrollbar-none no-scrollbar select-none">
        {GALLERY_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat;
          const count = getCategoryCount(cat);

          return (
            <button
              key={cat}
              onClick={() => handleFilterClick(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer flex items-center gap-2 border whitespace-nowrap ${
                isActive
                  ? 'bg-[#00f3ff]/10 border-[#00f3ff] text-[#00f3ff] shadow-[0_0_15px_rgba(0,243,255,0.2)]'
                  : 'bg-white/[0.02] border-white/10 text-[#8c8c8c] hover:text-white hover:border-white/30'
              }`}
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              <span>{cat}</span>
              <span className={`text-[9px] font-mono px-1.5 py-0.2 rounded-full ${
                isActive ? 'bg-[#00f3ff] text-black' : 'bg-white/10 text-[#8c8c8c]'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Asymmetric Bento Masonry Photo Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-min">
        {filteredItems.map((item, idx) => {
          const isFailed = failedImages[item.id];
          const spanClass = getBentoSpanClass(item.size);

          return (
            <div
              key={item.id}
              onClick={() => openLightbox(idx)}
              className={`group relative rounded-lg border border-white/10 hover:border-[#00f3ff]/60 bg-[#0a0a0a] overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-[0_12px_35px_rgba(0,243,255,0.15)] ${spanClass}`}
            >
              {/* Image or Futuristic Styled Placeholder */}
              {!isFailed ? (
                <img
                  src={item.image}
                  alt={item.alt || item.title}
                  onError={() => handleImageError(item.id)}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#0e0e14] via-[#08080c] to-[#040406] p-4 flex flex-col justify-between relative group-hover:scale-[1.02] transition-transform duration-500">
                  <div className="hud-grid opacity-30"></div>
                  
                  {/* Top Badge */}
                  <div className="flex justify-between items-start z-10">
                    <span className="text-[8px] font-mono tracking-widest uppercase px-2 py-0.5 rounded border border-[#00f3ff]/30 bg-[#00f3ff]/10 text-[#00f3ff]">
                      {item.category}
                    </span>
                    <Camera className="w-4 h-4 text-white/30 group-hover:text-[#00f3ff] transition-colors" />
                  </div>

                  {/* Center Placeholder Graphic */}
                  <div className="flex flex-col items-center justify-center text-center my-auto space-y-2 z-10 px-2">
                    <div className="w-10 h-10 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center group-hover:border-[#00f3ff]/40 transition-colors">
                      <ImageIcon className="w-5 h-5 text-[#00f3ff]/60 group-hover:text-[#00f3ff]" />
                    </div>
                    <span className="text-[9px] font-mono text-white/40 tracking-wider uppercase">
                      [PHOTO PLACEHOLDER]
                    </span>
                    <span className="text-[8px] font-mono text-emerald-400/80 bg-emerald-950/40 border border-emerald-500/20 px-1.5 py-0.5 rounded">
                      Add photo to: {item.image}
                    </span>
                  </div>

                  {/* Bottom title preview */}
                  <div className="z-10 text-left">
                    <p className="text-xs font-bold text-white uppercase font-syne">{item.title}</p>
                    <p className="text-[9px] font-mono text-white/50">{item.role} · {item.location} · {item.year}</p>
                  </div>
                </div>
              )}

              {/* Category Tag (Top Right) */}
              <div className="absolute top-3 right-3 z-20 pointer-events-none">
                <span className="text-[9px] font-mono tracking-widest uppercase px-2.5 py-0.5 rounded-full border border-white/10 bg-black/70 backdrop-blur-md text-white/80 group-hover:border-[#00f3ff]/40 group-hover:text-[#00f3ff] transition-all">
                  {item.category}
                </span>
              </div>

              {/* Hover Zoom Icon (Top Left) */}
              <div className="absolute top-3 left-3 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="w-7 h-7 rounded-full bg-black/70 border border-[#00f3ff]/40 flex items-center justify-center text-[#00f3ff]">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Hover Gradient Overlay & Text Container */}
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-85 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 sm:p-5">
                <div className="space-y-1 text-left transform translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 
                    className="text-sm sm:text-base font-bold text-white uppercase tracking-wide group-hover:text-[#00f3ff] transition-colors leading-snug"
                    style={{ fontFamily: "'Syne', sans-serif" }}
                  >
                    {item.title}
                  </h3>
                  
                  <div className="flex items-center gap-1 text-[10px] sm:text-xs font-mono text-[#00f3ff]/90 tracking-wider">
                    <span>{item.role}</span>
                    <span>·</span>
                    <span>{item.location}</span>
                    <span>·</span>
                    <span>{item.year}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {currentLightboxItem && (
        <div 
          className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 md:p-10 animate-[line-fade-in_0.2s_ease-out]"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Cyber Window Dialog Container */}
          <div className="relative w-full max-w-5xl max-h-[90vh] bg-[#09090b] border border-[#00f3ff]/40 rounded-lg shadow-[0_0_50px_rgba(0,243,255,0.2)] flex flex-col overflow-hidden">
            
            {/* Modal Header */}
            <div className="bg-[#0e0e12] border-b border-white/10 px-4 py-3 flex items-center justify-between z-30 select-none">
              <div className="flex items-center gap-2 text-white font-mono text-xs font-bold tracking-widest uppercase">
                <Sparkles className="w-4 h-4 text-[#00f3ff]" />
                <span className="text-[#00f3ff]">GALLERY_VIEWER</span>
                <span className="text-white/30">//</span>
                <span className="text-white/70">{currentLightboxItem.category}</span>
              </div>

              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="p-1.5 rounded text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                title="Close (Esc)"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Body: Image + Info Split */}
            <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-0 relative">
              
              {/* Image Container (Left / Top) */}
              <div className="lg:col-span-8 bg-black flex items-center justify-center min-h-[300px] lg:min-h-[480px] p-4 relative group">
                {!failedImages[currentLightboxItem.id] ? (
                  <img
                    src={currentLightboxItem.image}
                    alt={currentLightboxItem.alt || currentLightboxItem.title}
                    className="max-h-[70vh] w-auto max-w-full object-contain rounded shadow-2xl"
                  />
                ) : (
                  <div className="w-full h-full min-h-[320px] bg-gradient-to-br from-[#12121c] via-[#09090e] to-[#040406] flex flex-col items-center justify-center p-8 text-center space-y-4 border border-dashed border-[#00f3ff]/30 rounded">
                    <Camera className="w-12 h-12 text-[#00f3ff]/50 animate-bounce" />
                    <div>
                      <h4 className="text-base font-bold text-white uppercase font-syne">{currentLightboxItem.title}</h4>
                      <p className="text-xs font-mono text-[#00f3ff] mt-1">Photo Placeholder Active</p>
                    </div>
                    <div className="bg-black/60 border border-white/10 p-3 rounded text-[11px] font-mono text-[#8c8c8c] max-w-md">
                      <p className="text-white font-semibold mb-1">To show your real photo here:</p>
                      <code className="text-emerald-400 bg-emerald-950/60 px-2 py-1 rounded block overflow-x-auto">
                        Save photo to: public{currentLightboxItem.image}
                      </code>
                    </div>
                  </div>
                )}

                {/* Left / Right Nav Overlay Buttons inside image box for easy access */}
                <button
                  onClick={(e) => { e.stopPropagation(); prevLightboxItem(); }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 border border-white/20 hover:border-[#00f3ff] text-white hover:text-[#00f3ff] flex items-center justify-center transition-all cursor-pointer backdrop-blur-md"
                  title="Previous (Left Arrow)"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                <button
                  onClick={(e) => { e.stopPropagation(); nextLightboxItem(); }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 border border-white/20 hover:border-[#00f3ff] text-white hover:text-[#00f3ff] flex items-center justify-center transition-all cursor-pointer backdrop-blur-md"
                  title="Next (Right Arrow)"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              {/* Sidebar Info Section (Right / Bottom) */}
              <div className="lg:col-span-4 p-6 bg-[#0b0b0f] border-t lg:border-t-0 lg:border-l border-white/10 flex flex-col justify-between space-y-6">
                
                <div className="space-y-4">
                  {/* Category Pill */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-widest uppercase bg-[#00f3ff]/10 border border-[#00f3ff]/40 text-[#00f3ff]">
                    <span>{currentLightboxItem.category}</span>
                  </div>

                  {/* Title */}
                  <h3 
                    className="text-xl sm:text-2xl font-bold text-white uppercase tracking-wide leading-tight"
                    style={{ fontFamily: "'Syne', sans-serif" }}
                  >
                    {currentLightboxItem.title}
                  </h3>

                  {/* Metadata Chips */}
                  <div className="space-y-2 border-y border-white/5 py-4 font-mono text-xs text-[#8c8c8c]">
                    <div className="flex items-center gap-2">
                      <UserCheck className="w-3.5 h-3.5 text-[#00f3ff]" />
                      <span className="text-white/40">Role:</span>
                      <span className="text-white font-semibold">{currentLightboxItem.role}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#00f3ff]" />
                      <span className="text-white/40">Location:</span>
                      <span className="text-white font-semibold">{currentLightboxItem.location}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-[#00f3ff]" />
                      <span className="text-white/40">Year:</span>
                      <span className="text-white font-semibold">{currentLightboxItem.year}</span>
                    </div>
                  </div>

                  {/* Detailed Description */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono tracking-widest text-[#505050] uppercase block">
                      // DETAILS & IMPACT
                    </span>
                    <p className="text-xs text-[#8c8c8c] leading-relaxed font-light">
                      {currentLightboxItem.description}
                    </p>
                  </div>
                </div>

                {/* Footer Navigation Bar inside sidebar */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono select-none">
                  <span className="text-[#505050]">
                    {lightboxIndex !== null ? lightboxIndex + 1 : 1} / {filteredItems.length}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={prevLightboxItem}
                      className="px-3 py-1.5 rounded border border-white/10 hover:border-[#00f3ff] bg-white/[0.02] text-white hover:text-[#00f3ff] transition-all cursor-pointer flex items-center gap-1 text-[10px]"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" /> PREV
                    </button>
                    <button
                      onClick={nextLightboxItem}
                      className="px-3 py-1.5 rounded border border-white/10 hover:border-[#00f3ff] bg-white/[0.02] text-white hover:text-[#00f3ff] transition-all cursor-pointer flex items-center gap-1 text-[10px]"
                    >
                      NEXT <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default HighlightsView;
