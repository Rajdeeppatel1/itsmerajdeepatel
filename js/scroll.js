// js/scroll.js
// Orchestrates smooth scrolling (Lenis synced to GSAP ticker), Scroll reveals (GSAP + ScrollTrigger),
// active navigation link highlights, magnetic buttons, and 3D tilt cards.

export class ScrollManager {
  constructor(threeBackground) {
    this.threeBackground = threeBackground;
    this.lenis = null;
    this.init();
  }

  init() {
    const isDesktopFine =
      window.innerWidth >= 768 && (window.matchMedia?.('(pointer: fine)').matches ?? true);
    this.hasGsap = isDesktopFine && typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';
    this.hasLenis = isDesktopFine && typeof Lenis !== 'undefined';

    // 1. Initialize Lenis Smooth Scroll on desktop only (native touch scroll on mobile for 60fps smoothness)
    this.initLenis();

    // 2. Register GSAP ScrollTrigger when available
    if (this.hasGsap) {
      gsap.registerPlugin(ScrollTrigger);
    }

    // 3. Connect scroll events cleanly (GSAP ticker or native scroll listener)
    this.connectScrollEvents();

    // 4. Hero Text / Elements Reveal on Load
    this.playHeroIntro();

    // 5. Scroll Reveals for Sections & Items
    this.setupScrollReveals();

    // 6. Active Nav Link Highlighting
    this.setupActiveNavHighlight();

    // 7. Interactive Magnetic Hover Effect
    this.setupMagneticHover();

    // 8. 3D Tilt & Light-tracking Glow for Glass Bento Cards
    this.setupTiltAndGlowCards();
  }

  initLenis() {
    if (this.hasLenis) {
      this.lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
        wheelMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 1.5,
        infinite: false,
      });
    }

    // Handle scroll-to targets smoothly
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (!targetId || targetId === '#') return;
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          if (this.lenis) {
            this.lenis.scrollTo(targetEl, {
              offset: 0,
              duration: 1.0,
              immediate: false,
            });
          } else {
            targetEl.scrollIntoView({ behavior: 'smooth' });
          }

          // Close mobile menu if open
          const mobileMenu = document.querySelector('.mobile-menu');
          const navToggle = document.querySelector('.nav-toggle');
          if (mobileMenu && mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            navToggle?.classList.remove('active');
            document.body.style.overflow = '';
          }
        }
      });
    });
  }

  connectScrollEvents() {
    const progressBar = document.getElementById('scroll-progress');
    const header = document.querySelector('.header');
    let isHeaderScrolled = false;

    const updateScrollUi = (scrollY, limit) => {
      if (progressBar) {
        const progress = limit > 0 ? Math.max(0, Math.min(1, scrollY / limit)) : 0;
        progressBar.style.transform = `scaleX(${progress})`;
      }

      if (this.threeBackground) {
        const progress = limit > 0 ? scrollY / limit : 0;
        this.threeBackground.updateScroll(progress);
      }

      if (header) {
        const shouldScroll = scrollY > 50;
        if (shouldScroll !== isHeaderScrolled) {
          isHeaderScrolled = shouldScroll;
          header.classList.toggle('scrolled', shouldScroll);
        }
      }
    };

    if (this.lenis) {
      this.lenis.on('scroll', (e) => {
        if (this.hasGsap) ScrollTrigger.update();
        updateScrollUi(e.scroll, e.limit);
      });

      if (this.hasGsap) {
        // Drive Lenis strictly from GSAP's ticker so scroll and animations never drift out of phase
        this._onTick = (time) => {
          if (!document.hidden) {
            this.lenis.raf(time * 1000);
          }
        };
        gsap.ticker.add(this._onTick);
        gsap.ticker.lagSmoothing(0);
      } else {
        const rafLoop = (time) => {
          if (!document.hidden) {
            this.lenis?.raf(time);
          }
          requestAnimationFrame(rafLoop);
        };
        requestAnimationFrame(rafLoop);
      }
      return;
    }

    const onNativeScroll = () => {
      const limit = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      updateScrollUi(window.scrollY || window.pageYOffset || 0, limit);
    };
    window.addEventListener('scroll', onNativeScroll, { passive: true });
    onNativeScroll();
  }

  playHeroIntro() {
    const hero = document.querySelector('.hero-section');
    if (hero) hero.style.opacity = '1';

    if (!this.hasGsap) return;

    // Gentle transform-only entrance (preserves initial opacity: 1 to eliminate FOUC flashes)
    const timeline = gsap.timeline({ defaults: { ease: 'power3.out', overwrite: 'auto' } });

    timeline.fromTo(
      '.polaroid-frame',
      { y: 12, rotation: 3 },
      { y: 0, rotation: 3, duration: 0.55 },
      0
    );

    timeline.fromTo(
      '.hero-text-col',
      { y: 10 },
      { y: 0, duration: 0.5 },
      0
    );
  }

  setupScrollReveals() {
    const revealElements = document.querySelectorAll('.reveal-up');

    if (!this.hasGsap) {
      revealElements.forEach((el) => {
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }

    revealElements.forEach((element) => {
      if (element.closest('.hero-section')) return;

      gsap.fromTo(
        element,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 88%',
            once: true,
          },
        }
      );
    });

    ScrollTrigger.batch('.timeline-item', {
      once: true,
      onEnter: (batch) => {
        gsap.fromTo(
          batch,
          { opacity: 0, x: -16 },
          { opacity: 1, x: 0, duration: 0.7, stagger: 0.14, overwrite: 'auto' }
        );
      },
      start: 'top 85%',
    });

    ScrollTrigger.batch('.bento-item', {
      once: true,
      onEnter: (batch) => {
        gsap.fromTo(
          batch,
          { opacity: 0, scale: 0.97, y: 24 },
          { opacity: 1, scale: 1, y: 0, duration: 0.75, ease: 'power2.out', stagger: 0.12, overwrite: 'auto' }
        );
      },
      start: 'top 85%',
    });

    ScrollTrigger.batch('.skills-category', {
      once: true,
      onEnter: (batch) => {
        gsap.fromTo(
          batch,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.65, stagger: 0.12, overwrite: 'auto' }
        );
      },
      start: 'top 88%',
    });

    ScrollTrigger.batch('.cert-card', {
      once: true,
      onEnter: (batch) => {
        gsap.fromTo(
          batch,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.65, stagger: 0.08, overwrite: 'auto' }
        );
      },
      start: 'top 88%',
    });
  }

  setupActiveNavHighlight() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const sideLinks = document.querySelectorAll('.dock a');
    let activeId = '';

    const activateLink = (id) => {
      if (!id || id === activeId) return;
      activeId = id;
      const targetHref = `#${id}`;
      navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === targetHref));
      mobileLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === targetHref));
      sideLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === targetHref));
    };

    if (!this.hasGsap) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) activateLink(entry.target.id);
          });
        },
        { threshold: 0.35 }
      );
      sections.forEach((section) => observer.observe(section));
      return;
    }

    sections.forEach((section) => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top 45%',
        end: 'bottom 45%',
        onEnter: () => activateLink(section.id),
        onEnterBack: () => activateLink(section.id),
      });
    });
  }

  setupMagneticHover() {
    if (!this.hasGsap || 'ontouchstart' in window || navigator.maxTouchPoints > 0) return;

    const magnetics = document.querySelectorAll('.magnetic');

    magnetics.forEach((el) => {
      let rect = null;
      let rafId = 0;

      el.addEventListener('mouseenter', () => {
        rect = el.getBoundingClientRect();
      });

      el.addEventListener('mousemove', (e) => {
        if (!rect) rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          gsap.to(el, {
            x: x * 0.4,
            y: y * 0.4,
            duration: 0.3,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        });
      });

      el.addEventListener('mouseleave', () => {
        rect = null;
        if (rafId) cancelAnimationFrame(rafId);
        gsap.to(el, {
          x: 0,
          y: 0,
          duration: 0.5,
          ease: 'elastic.out(1.1, 0.4)',
          overwrite: 'auto',
        });
      });
    });
  }

  setupTiltAndGlowCards() {
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

    const cards = document.querySelectorAll('.glass-card');
    const isDesktop = window.innerWidth >= 768;

    cards.forEach((card) => {
      const isTilt = isDesktop && card.classList.contains('tilt-element');
      let rect = null;
      let rafId = 0;

      card.addEventListener('mouseenter', () => {
        rect = card.getBoundingClientRect();
      });

      card.addEventListener('mousemove', (e) => {
        if (!rect) rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          card.style.setProperty('--x', `${x}px`);
          card.style.setProperty('--y', `${y}px`);

          if (isTilt && rect) {
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const angleX = -((y - centerY) / centerY) * 7;
            const angleY = ((x - centerX) / centerX) * 7;

            if (this.hasGsap) {
              gsap.to(card, {
                rotateX: angleX,
                rotateY: angleY,
                transformPerspective: 1000,
                duration: 0.25,
                ease: 'power2.out',
                overwrite: 'auto',
              });
            }
          }
        });
      });

      card.addEventListener('mouseleave', () => {
        rect = null;
        if (rafId) cancelAnimationFrame(rafId);
        if (isTilt && this.hasGsap) {
          gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.45,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        }
      });
    });
  }
}
