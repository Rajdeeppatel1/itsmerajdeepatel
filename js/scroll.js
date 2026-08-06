// js/scroll.js
// Orchestrates smooth scrolling (Lenis), Scroll reveals (GSAP + ScrollTrigger),
// active navigation link highlights, magnetic buttons, and 3D tilt cards.

export class ScrollManager {
  constructor(threeBackground) {
    this.threeBackground = threeBackground;
    this.lenis = null;
    this.init();
  }

  init() {
    // 1. Initialize Lenis Smooth Scroll
    this.initLenis();

    // 2. Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // 3. Connect Lenis scroll events to Three.js background and ScrollTrigger
    this.connectScrollEvents();

    // 4. Hero Text / Elements Reveal on Load
    this.playHeroIntro();

    // 5. ScrollTrigger Reveals for Sections & Items
    this.setupScrollReveals();

    // 6. Active Nav Link Highlighting
    this.setupActiveNavHighlight();

    // 7. Interactive Magnetic Hover Effect
    this.setupMagneticHover();

    // 8. 3D Tilt & Light-tracking Glow for Glass Bento Cards
    this.setupTiltAndGlowCards();
  }

  initLenis() {
    this.lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // smooth exponential easing
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false, // keep touch device scrolling natural
      touchMultiplier: 2,
      infinite: false,
    });

    // Synchronize Lenis with GSAP's ticker
    function raf(time) {
      this.lenis.raf(time);
      requestAnimationFrame(raf.bind(this));
    }
    requestAnimationFrame(raf.bind(this));

    // Handle scroll-to targets smoothly
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = anchor.getAttribute('href');
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          this.lenis.scrollTo(targetEl, {
            offset: 0,
            duration: 1.2,
            immediate: false,
          });
          
          // Close mobile menu if open
          const mobileMenu = document.querySelector('.mobile-menu');
          const navToggle = document.querySelector('.nav-toggle');
          if (mobileMenu && mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            navToggle.classList.remove('active');
          }
        }
      });
    });
  }

  connectScrollEvents() {
    this.lenis.on('scroll', (e) => {
      // 1. Tell GSAP to update ScrollTrigger
      ScrollTrigger.update();

      // 2. Update Scroll Progress Bar (Top)
      const scrollPos = e.scroll;
      const limit = e.limit;
      const progress = limit > 0 ? scrollPos / limit : 0;
      
      const progressBar = document.getElementById('scroll-progress');
      if (progressBar) {
        progressBar.style.width = `${progress * 100}%`;
      }

      // 3. Update Three.js background scene positions/rotations
      if (this.threeBackground) {
        this.threeBackground.updateScroll(progress);
      }

      // 4. Shrink/Solidify Header Navigation
      const header = document.querySelector('.header');
      if (header) {
        if (scrollPos > 50) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      }
    });

    // Update ScrollTrigger on Lenis tick
    gsap.ticker.add((time) => {
      this.lenis.raf(time * 1000);
    });

    // Disable GSAP lag smoothing to keep scrolling in perfect sync
    gsap.ticker.lagSmoothing(0);
  }

  playHeroIntro() {
    const timeline = gsap.timeline({ defaults: { ease: 'power4.out' } });

    // Ensure things show on load
    gsap.set('.hero-section', { opacity: 1 });

    // Animate Polaroid Frame
    timeline.fromTo(
      '.polaroid-frame',
      { opacity: 0, scale: 0.85, y: 30, rotation: 12 },
      { opacity: 1, scale: 1, y: 0, rotation: 5, duration: 1.2 },
      0.1
    );

    // Animate meta header text
    timeline.fromTo(
      '.hero-meta-text',
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 1 },
      '-=0.8'
    );

    // Animate Hero Title
    timeline.fromTo(
      '.hero-title',
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1.2 },
      '-=0.7'
    );

    // Fade reveal subtitle
    timeline.fromTo(
      '.hero-subtitle',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1.2 },
      '-=0.8'
    );

    // Social tab buttons stagger in
    timeline.fromTo(
      '.social-tab',
      { opacity: 0, scale: 0.95, y: 15 },
      { opacity: 1, scale: 1, y: 0, duration: 0.8, stagger: 0.12 },
      '-=0.8'
    );

    // Show navbar items
    timeline.fromTo(
      '.header',
      { opacity: 0, y: -30 },
      { opacity: 1, y: 0, duration: 1 },
      '-=1.2'
    );
  }

  setupScrollReveals() {
    // Select all items to trigger reveals
    const revealElements = document.querySelectorAll('.reveal-up');

    revealElements.forEach((element) => {
      // Exclude hero elements since we animate them explicitly
      if (element.closest('.hero-section')) return;

      gsap.fromTo(
        element,
        {
          opacity: 0,
          y: 40,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 85%', // trigger when element top is 85% from top of viewport
            toggleActions: 'play none none none',
          },
        }
      );
    });

    // Timeline content lines - stagger reveals
    ScrollTrigger.batch('.timeline-item', {
      onEnter: (batch) => {
        gsap.fromTo(
          batch,
          { opacity: 0, x: -20 },
          { opacity: 1, x: 0, duration: 0.9, stagger: 0.25, overwrite: 'auto' }
        );
      },
      start: 'top 80%',
    });

    // Bento grids items stagger reveal
    ScrollTrigger.batch('.bento-item', {
      onEnter: (batch) => {
        gsap.fromTo(
          batch,
          { opacity: 0, scale: 0.96, y: 30 },
          { opacity: 1, scale: 1, y: 0, duration: 1.0, ease: 'power2.out', stagger: 0.2, overwrite: 'auto' }
        );
      },
      start: 'top 80%',
    });

    // Skills lists entry stagger
    ScrollTrigger.batch('.skills-category', {
      onEnter: (batch) => {
        gsap.fromTo(
          batch,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.18, overwrite: 'auto' }
        );
      },
      start: 'top 85%',
    });

    // Certifications grid entries stagger
    ScrollTrigger.batch('.cert-card', {
      onEnter: (batch) => {
        gsap.fromTo(
          batch,
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, overwrite: 'auto' }
        );
      },
      start: 'top 85%',
    });
  }

  setupActiveNavHighlight() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const sideLinks = document.querySelectorAll('.dock a');

    const activateLink = (id) => {
      navLinks.forEach((link) => {
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
      mobileLinks.forEach((link) => {
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
      sideLinks.forEach((link) => {
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    };

    sections.forEach((section) => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top 45%', // section enters viewport midway
        end: 'bottom 45%',
        onEnter: () => activateLink(section.id),
        onEnterBack: () => activateLink(section.id),
      });
    });
  }

  setupMagneticHover() {
    // Disable magnetic physics on touch devices
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

    const magnetics = document.querySelectorAll('.magnetic');

    magnetics.forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        
        // Find distance of cursor from target element center
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        // Animate elements slightly towards mouse (magnetic pull)
        gsap.to(el, {
          x: x * 0.45,
          y: y * 0.45,
          duration: 0.35,
          ease: 'power2.out',
        });
      });

      el.addEventListener('mouseleave', () => {
        // Snap back to base coordinates on mouse leave
        gsap.to(el, {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: 'elastic.out(1.1, 0.4)',
        });
      });
    });
  }

  setupTiltAndGlowCards() {
    // Mouse tracked radial glow effect & 3D tilt
    const cards = document.querySelectorAll('.glass-card');
    
    // Disable tilts on mobile to optimize GPU render rates
    const isMobile = window.innerWidth < 768;

    cards.forEach((card) => {
      // Glow Tracker
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty('--x', `${x}px`);
        card.style.setProperty('--y', `${y}px`);
      });

      // 3D Tilt (Only on desktop)
      if (card.classList.contains('tilt-element') && !isMobile) {
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          
          // Get values relative to center coordinates
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          const deltaX = x - centerX;
          const deltaY = y - centerY;

          // Convert to angles (Max tilt: 8 degrees)
          const angleX = -(deltaY / centerY) * 7;
          const angleY = (deltaX / centerX) * 7;

          gsap.to(card, {
            rotateX: angleX,
            rotateY: angleY,
            transformPerspective: 1000,
            duration: 0.3,
            ease: 'power2.out',
            overwrite: 'auto'
          });
        });

        card.addEventListener('mouseleave', () => {
          // Snap back smoothly
          gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.5,
            ease: 'power2.out',
            overwrite: 'auto'
          });
        });
      }
    });
  }
}
