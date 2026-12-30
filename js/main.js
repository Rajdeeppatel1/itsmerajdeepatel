// js/main.js
// Main entry point - orchestrates initialization of SwarmCursor, smooth scroll, cursors, and mobile menus.

import { ScrollManager } from './scroll.js';
import { initGallery } from './gallery.js';
import { initClientShield } from './shield.js';

function activateDeferredStyles() {
  document.querySelectorAll('link[data-defer-css]').forEach((link) => {
    if (link.media !== 'all') {
      link.media = 'all';
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  // Enable lightweight client-side deterrence (right-click, view-source shortcuts, image drag)
  initClientShield();

  // Upgrade non-blocking stylesheets (fonts & custom cursor) immediately after DOM parse
  activateDeferredStyles();

  // 0. Defer React Bits SwarmCursor & Dark-Theme Particles until after first paint so Hero opens instantaneously
  const swarmRootEl = document.getElementById('swarm-cursor-root');
  const particlesRootEl = document.getElementById('particles-bg-root');
  let unmountSwarmCursor = null;
  let unmountParticlesBg = null;
  let isDisposed = false;

  const scheduleAfterFirstPaint = (cb) => {
    requestAnimationFrame(() => {
      if (typeof requestIdleCallback === 'function') {
        requestIdleCallback(cb, { timeout: 250 });
      } else {
        setTimeout(cb, 32);
      }
    });
  };

  scheduleAfterFirstPaint(async () => {
    if (isDisposed) return;
    if (particlesRootEl) {
      try {
        const { mountParticlesBg } = await import('../src/particles-bg-mount.jsx');
        if (!isDisposed) unmountParticlesBg = mountParticlesBg(particlesRootEl);
      } catch (error) {
        console.warn('Particles background initialization failed:', error);
      }
    }

    const supportsCursorSwarm =
      window.innerWidth >= 768 && (window.matchMedia?.('(pointer: fine)').matches ?? true);
    if (swarmRootEl && supportsCursorSwarm && !isDisposed) {
      try {
        const { mountSwarmCursor } = await import('../src/swarm-cursor-mount.jsx');
        if (!isDisposed) unmountSwarmCursor = mountSwarmCursor(swarmRootEl);
      } catch (error) {
        console.warn('SwarmCursor initialization failed:', error);
      }
    }
  });

  const cleanupOverlays = () => {
    isDisposed = true;
    unmountSwarmCursor?.();
    unmountSwarmCursor = null;
    unmountParticlesBg?.();
    unmountParticlesBg = null;
  };
  window.addEventListener('pagehide', cleanupOverlays, { once: true });
  if (import.meta.hot) {
    import.meta.hot.dispose(cleanupOverlays);
  }

  // 2. Initialize Lenis + GSAP ScrollManager
  let scrollManager = null;
  try {
    scrollManager = new ScrollManager(null);
  } catch (error) {
    console.error('GSAP / Lenis ScrollManager initialization failed:', error);
  }

  // 4. Mobile Menu Drawer Toggle Logic
  setupMobileMenu();

  // 5. Contact Form Submission Micro-interactions
  setupContactForm();

  // 6. Setup Hanging Spiderman Theme Toggle
  setupSpidermanPull();

  // 7. Setup Spiderman Headphone music synthesis toggle
  setupMusicToggle();

  // 8. Setup Horizontal auto-scroll & drag experience shelf
  setupExperienceShelf();

  // 9. Setup 3D Rubik's Cube interactive rotations
  setupRotatableCube();

  // 10. Setup Polaroid click state toggle
  setupPolaroidClick();

  // 11. Setup Highlights & Gallery Bento Grid & Lightbox
  try {
    initGallery();
  } catch (error) {
    console.error('Gallery initialization failed:', error);
  }
});

function setupMobileMenu() {
  const navToggle = document.querySelector('.nav-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (!navToggle || !mobileMenu) return;

  const toggleMenu = () => {
    navToggle.classList.toggle('active');
    mobileMenu.classList.toggle('active');

    // Toggle body overflow to prevent background scrolling when menu is open
    if (mobileMenu.classList.contains('active')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  navToggle.addEventListener('click', toggleMenu);

  // Close mobile menu when clicking any link
  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (mobileMenu.classList.contains('active')) {
        toggleMenu();
      }
    });
  });
}

function setupContactForm() {
  const contactForm = document.querySelector('.contact-form');
  if (!contactForm) return;

  let isSubmitting = false;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Stop standard form submission redirect
    if (isSubmitting) return;

    const formData = new FormData(contactForm);
    // Honeypot check: silently ignore automated bot submissions
    if (formData.get('botcheck')) {
      contactForm.reset();
      return;
    }

    const name = String(formData.get('name') || '').trim().slice(0, 100);
    const email = String(formData.get('email') || '').trim().slice(0, 160);
    const message = String(formData.get('message') || '').trim().slice(0, 2000);
    if (!name || !email || !message) return;

    const submitBtn = contactForm.querySelector('.btn-submit');
    const submitSpan = submitBtn.querySelector('span');
    const originalText = submitSpan.textContent;

    isSubmitting = true;
    submitBtn.disabled = true;
    submitSpan.textContent = 'Sending Message...';
    submitBtn.style.opacity = '0.75';

    // Construct Form Data to send to Web3Forms
    const formObject = {};
    formData.forEach((value, key) => {
      if (key !== 'botcheck') {
        formObject[key] = typeof value === 'string' ? value.trim() : value;
      }
    });
    formObject.name = name;
    formObject.email = email;
    formObject.message = message;

    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify(formObject)
    })
      .then(async (response) => {
        if (response.status === 200) {
          submitSpan.textContent = 'Thank you!';
          submitBtn.style.background = 'linear-gradient(135deg, #22c55e 0%, #10b981 100%)'; // Success Green
          submitBtn.style.boxShadow = '0 0 15px rgba(34, 197, 94, 0.4)';
        } else {
          submitSpan.textContent = 'Error!';
          submitBtn.style.background = 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'; // Error Red
        }
      })
      .catch(() => {
        submitSpan.textContent = 'Network Error!';
        submitBtn.style.background = 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'; // Error Red
      })
      .then(() => {
        // Reset form and styles after delay
        setTimeout(() => {
          contactForm.reset();
          submitSpan.textContent = originalText;
          submitBtn.style.background = '';
          submitBtn.style.boxShadow = '';
          submitBtn.style.opacity = '';
          submitBtn.disabled = false;
          isSubmitting = false;
        }, 2500);
      });
  });
}

function setupSpidermanPull() {
  const container = document.getElementById('spiderman-container');
  if (!container) return;

  const webLine = container.querySelector('.web-line');
  const body = container.querySelector('.spiderman-body');
  if (!webLine || !body) return;

  let startY = 0;
  let currentY = 0;
  let isDragging = false;
  const getBaseWebHeight = () => (window.innerWidth <= 860 ? 14 : 60);

  const dragStart = (e) => {
    isDragging = true;
    startY = e.clientY || e.touches?.[0]?.clientY || 0;
    body.style.transition = 'none';
    webLine.style.transition = 'none';
  };

  const dragMove = (e) => {
    if (!isDragging) return;

    // Prevent default scrolling on mobile drag
    if (e.cancelable) e.preventDefault();

    const clientY = e.clientY || e.touches?.[0]?.clientY || 0;
    let dy = clientY - startY;

    // Only allow pulling down, clamp to 120px
    if (dy < 0) dy = 0;
    if (dy > 120) dy = 120;

    currentY = dy;

    // Translate Spiderman and stretch the web line
    body.style.transform = `translateY(${dy}px)`;
    webLine.style.height = `${getBaseWebHeight() + dy}px`;
  };

  const dragEnd = () => {
    if (!isDragging) return;
    isDragging = false;
    const baseHeight = getBaseWebHeight();

    // Trigger theme toggle if pulled past threshold (60px)
    if (currentY > 60) {
      const isLight = document.documentElement.classList.toggle('light');
      document.documentElement.classList.toggle('dark', !isLight);
    }
    currentY = 0;

    // Spring animation snap back using GSAP if loaded
    if (typeof gsap !== 'undefined') {
      gsap.to(body, {
        y: 0,
        duration: 0.6,
        ease: 'elastic.out(1.2, 0.4)'
      });
      gsap.to(webLine, {
        height: baseHeight,
        duration: 0.6,
        ease: 'elastic.out(1.2, 0.4)'
      });
    } else {
      body.style.transition = 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)';
      webLine.style.transition = 'height 0.4s cubic-bezier(0.25, 1, 0.5, 1)';
      body.style.transform = 'translateY(0)';
      webLine.style.height = `${baseHeight}px`;
    }
  };

  // Mouse Events
  body.addEventListener('mousedown', dragStart);
  window.addEventListener('mousemove', dragMove);
  window.addEventListener('mouseup', dragEnd);

  // Touch Events
  body.addEventListener('touchstart', dragStart, { passive: true });
  window.addEventListener('touchmove', dragMove, { passive: false });
  window.addEventListener('touchend', dragEnd);
}

function setupMusicToggle() {
  const soundBtn = document.getElementById('sound');
  if (!soundBtn) return;

  const TRACK_SRC = '/audio/theme-song.mp3';
  const SEGMENT_START = 24;
  const SEGMENT_END = 50;
  const TARGET_VOLUME = 0.85;

  let audio = null;
  let isPlaying = false;
  let fadeRaf = null;
  let loadPromise = null;

  const syncButtonUI = (playing) => {
    soundBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    soundBtn.classList.toggle('playing', playing);
    const hint = soundBtn.querySelector('.sound-hint');
    if (hint) hint.textContent = playing ? 'mute' : 'play';
  };

  const cancelFade = () => {
    if (fadeRaf !== null) {
      cancelAnimationFrame(fadeRaf);
      fadeRaf = null;
    }
  };

  const fadeVolume = (from, to, durationMs, onDone) => {
    cancelFade();
    if (!audio) return;
    const start = performance.now();
    audio.volume = from;

    const tick = (now) => {
      if (!audio) return;
      const t = Math.min(1, (now - start) / durationMs);
      audio.volume = from + (to - from) * t;
      if (t < 1) {
        fadeRaf = requestAnimationFrame(tick);
      } else {
        fadeRaf = null;
        if (onDone) onDone();
      }
    };

    fadeRaf = requestAnimationFrame(tick);
  };

  const resetPlaybackState = () => {
    cancelFade();
    isPlaying = false;
    syncButtonUI(false);
    if (audio) {
      audio.pause();
    }
  };

  const getAudio = () => {
    if (audio) return audio;

    audio = new Audio(TRACK_SRC);
    audio.preload = 'none';
    audio.volume = 0;

    audio.addEventListener('timeupdate', () => {
      if (!audio || !isPlaying || audio.muted) return;
      if (audio.currentTime >= SEGMENT_END) {
        audio.currentTime = SEGMENT_START;
      } else if (audio.currentTime < SEGMENT_START - 0.1) {
        audio.currentTime = SEGMENT_START;
      }
    });

    audio.addEventListener('ended', () => {
      if (!audio || !isPlaying) return;
      audio.currentTime = SEGMENT_START;
      audio.play().catch(resetPlaybackState);
    });

    audio.addEventListener('error', resetPlaybackState);
    return audio;
  };

  const ensureMetadataLoaded = (el) => {
    if (el.readyState >= 1) return Promise.resolve();
    if (loadPromise) return loadPromise;

    loadPromise = new Promise((resolve, reject) => {
      const onLoaded = () => {
        cleanup();
        resolve();
      };
      const onError = () => {
        cleanup();
        reject(new Error('Failed to load audio metadata'));
      };
      const cleanup = () => {
        el.removeEventListener('loadedmetadata', onLoaded);
        el.removeEventListener('error', onError);
        loadPromise = null;
      };
      el.addEventListener('loadedmetadata', onLoaded, { once: true });
      el.addEventListener('error', onError, { once: true });
    });

    return loadPromise;
  };

  const seekToSegmentStart = (el) => {
    if (el.currentTime >= SEGMENT_START && el.currentTime < SEGMENT_END - 0.25) {
      return Promise.resolve();
    }
    return new Promise((resolve) => {
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        el.removeEventListener('seeked', finish);
        resolve();
      };
      el.addEventListener('seeked', finish, { once: true });
      el.currentTime = SEGMENT_START;
      setTimeout(finish, 300);
    });
  };

  const startTrack = async () => {
    const el = getAudio();
    cancelFade();
    el.muted = true;
    el.volume = 0;

    if (el.readyState >= 1 && (el.currentTime < SEGMENT_START || el.currentTime >= SEGMENT_END - 0.25)) {
      el.currentTime = SEGMENT_START;
    }

    try {
      // Call play() immediately in the click gesture so mobile browsers allow playback
      const playPromise = el.play();
      await Promise.all([playPromise, ensureMetadataLoaded(el)]);
      if (!isPlaying) {
        el.pause();
        return;
      }
      await seekToSegmentStart(el);
      if (!isPlaying) {
        el.pause();
        return;
      }
      el.muted = false;
      fadeVolume(0, TARGET_VOLUME, 200);
    } catch {
      resetPlaybackState();
    }
  };

  const stopTrack = () => {
    if (!audio) return;
    fadeVolume(audio.volume, 0, 150, () => {
      if (audio && !isPlaying) {
        audio.pause();
      }
    });
  };

  soundBtn.addEventListener('click', async () => {
    isPlaying = !isPlaying;
    syncButtonUI(isPlaying);

    if (isPlaying) {
      await startTrack();
    } else {
      stopTrack();
    }
  });

  window.addEventListener('pagehide', resetPlaybackState);
}

function setupExperienceShelf() {
  const shelf = document.querySelector('.experience-shelf');
  if (!shelf) return;

  let isDown = false;
  let startX;
  let scrollLeft;
  let isPaused = false;
  let scrollSpeed = 0.8; // px per tick (slow and smooth)

  // 1. Drag Scroll Logic (Manual override)
  shelf.addEventListener('mousedown', (e) => {
    isDown = true;
    isPaused = true; // Pause auto-scrolling during drag
    shelf.classList.add('active');
    startX = e.pageX - shelf.offsetLeft;
    scrollLeft = shelf.scrollLeft;
  });

  shelf.addEventListener('mouseleave', () => {
    isDown = false;
    isPaused = false;
    shelf.classList.remove('active');
  });

  shelf.addEventListener('mouseup', () => {
    isDown = false;
    isPaused = false;
    shelf.classList.remove('active');
  });

  shelf.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - shelf.offsetLeft;
    const walk = (x - startX) * 1.5;
    shelf.scrollLeft = scrollLeft - walk;
  });

  // 2. Pause on Hover
  shelf.addEventListener('mouseenter', () => {
    isPaused = true;
  });
  shelf.addEventListener('mouseleave', () => {
    if (!isDown) {
      isPaused = false;
    }
  });

  // Touch triggers
  shelf.addEventListener('touchstart', () => {
    isPaused = true;
  }, { passive: true });
  shelf.addEventListener('touchend', () => {
    isPaused = false;
  });

  // 3. Auto Scroll Loop (only runs while visible on screen)
  let isVisible = true;
  let shelfRafId = 0;
  let lastShelfTime = 0;

  const stepShelf = (now) => {
    if (!isVisible || document.hidden) {
      shelfRafId = 0;
      return;
    }
    if (!isPaused && lastShelfTime) {
      const dt = Math.min(50, now - lastShelfTime);
      shelf.scrollLeft += scrollSpeed * (dt / 16.67);
      if (shelf.scrollLeft >= shelf.scrollWidth - shelf.clientWidth - 1) {
        shelf.scrollLeft = 0;
      }
    }
    lastShelfTime = now;
    shelfRafId = requestAnimationFrame(stepShelf);
  };

  const ensureShelfLoop = () => {
    if (!shelfRafId && isVisible && !document.hidden) {
      lastShelfTime = performance.now();
      shelfRafId = requestAnimationFrame(stepShelf);
    }
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
      if (isVisible) ensureShelfLoop();
    }, { threshold: 0.05 });
    observer.observe(shelf);
  }
  document.addEventListener('visibilitychange', ensureShelfLoop);
  ensureShelfLoop();
}

function setupRotatableCube() {
  const container = document.querySelector('.cube-container-horizontal');
  const cube = document.querySelector('.cube-container-horizontal .cube');
  if (!container || !cube) return;

  let isDragging = false;
  let isVisible = true;
  let cubeRafId = 0;
  let previousMousePosition = { x: 0, y: 0 };
  let rotation = { x: -25, y: 35 }; // beautiful isometric rotation angle

  const update = () => {
    if (!isVisible || document.hidden) {
      cubeRafId = 0;
      return;
    }
    if (!isDragging) {
      rotation.y += 0.20;
      rotation.x += 0.08;
      cube.style.transform = `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`;
    }
    cubeRafId = requestAnimationFrame(update);
  };

  const ensureCubeLoop = () => {
    if (!cubeRafId && isVisible && !document.hidden) {
      cubeRafId = requestAnimationFrame(update);
    }
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
      if (isVisible) ensureCubeLoop();
    }, { threshold: 0.05 });
    observer.observe(container);
  }
  document.addEventListener('visibilitychange', ensureCubeLoop);
  ensureCubeLoop();

  const dragStart = (clientX, clientY) => {
    isDragging = true;
    previousMousePosition = { x: clientX, y: clientY };
  };

  const dragMove = (clientX, clientY) => {
    if (!isDragging) return;
    const deltaMove = {
      x: clientX - previousMousePosition.x,
      y: clientY - previousMousePosition.y
    };
    rotation.y += deltaMove.x * 0.45;
    rotation.x -= deltaMove.y * 0.45;
    cube.style.transform = `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`;
    previousMousePosition = { x: clientX, y: clientY };
  };

  // Mouse drag listeners
  container.addEventListener('mousedown', (e) => {
    dragStart(e.clientX, e.clientY);
  });

  window.addEventListener('mousemove', (e) => {
    dragMove(e.clientX, e.clientY);
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
  });

  // Touch swipe listeners
  container.addEventListener('touchstart', (e) => {
    const touch = e.touches[0];
    dragStart(touch.clientX, touch.clientY);
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    const touch = e.touches[0];
    dragMove(touch.clientX, touch.clientY);
  }, { passive: true });

  window.addEventListener('touchend', () => {
    isDragging = false;
  });
}

function setupPolaroidClick() {
  const polaroid = document.querySelector('.polaroid-frame');
  if (!polaroid) return;

  polaroid.addEventListener('click', (e) => {
    polaroid.classList.toggle('is-clicked');
    e.stopPropagation(); // Prevent immediate closing by document listener
  });

  document.addEventListener('click', () => {
    polaroid.classList.remove('is-clicked');
  });
}






