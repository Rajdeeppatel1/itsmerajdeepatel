// js/main.js
// Main entry point - orchestrates initialization of 3D elements, smooth scroll, cursors, and mobile menus.

import { ThreeBackground } from './three-scene.js';
import { ScrollManager } from './scroll.js';

document.addEventListener('DOMContentLoaded', () => {
  console.log('Portfolio initialized — modern, minimalist, 3D aesthetics active.');

  // 1. Initialize Three.js Background Elements
  let threeBg = null;
  try {
    threeBg = new ThreeBackground();
  } catch (error) {
    console.error('Three.js background initialization failed:', error);
  }

  // 2. Initialize Custom Cursor Ring & Dot Followers
  initCustomCursor();

  // 3. Initialize Lenis + GSAP ScrollManager
  let scrollManager = null;
  try {
    scrollManager = new ScrollManager(threeBg);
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

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Stop standard form submission redirect

    const submitBtn = contactForm.querySelector('.btn-submit');
    const submitSpan = submitBtn.querySelector('span');
    const originalText = submitSpan.textContent;

    submitSpan.textContent = 'Sending Message...';
    submitBtn.style.opacity = '0.75';
    
    // Construct Form Data to send to Web3Forms
    const formData = new FormData(contactForm);
    const formObject = {};
    formData.forEach((value, key) => {
      formObject[key] = value;
    });

    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify(formObject)
    })
    .then(async (response) => {
      let json = await response.json();
      if (response.status === 200) {
        submitSpan.textContent = 'Thank you!';
        submitBtn.style.background = 'linear-gradient(135deg, #22c55e 0%, #10b981 100%)'; // Success Green
        submitBtn.style.boxShadow = '0 0 15px rgba(34, 197, 94, 0.4)';
      } else {
        console.error('Web3Forms Error:', json);
        submitSpan.textContent = 'Error!';
        submitBtn.style.background = 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'; // Error Red
      }
    })
    .catch((error) => {
      console.error('Web3Forms Network Error:', error);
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
    webLine.style.height = `${60 + dy}px`;
  };

  const dragEnd = () => {
    if (!isDragging) return;
    isDragging = false;

    // Trigger theme toggle if pulled past threshold (60px)
    if (currentY > 60) {
      const isLight = document.documentElement.classList.toggle('light');
      document.documentElement.classList.toggle('dark', !isLight);
    }

    // Spring animation snap back using GSAP if loaded
    if (typeof gsap !== 'undefined') {
      gsap.to(body, {
        y: 0,
        duration: 0.6,
        ease: 'elastic.out(1.2, 0.4)'
      });
      gsap.to(webLine, {
        height: 60,
        duration: 0.6,
        ease: 'elastic.out(1.2, 0.4)'
      });
    } else {
      body.style.transition = 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)';
      webLine.style.transition = 'height 0.4s cubic-bezier(0.25, 1, 0.5, 1)';
      body.style.transform = 'translateY(0px)';
      webLine.style.height = '60px';
    }

    currentY = 0;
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

function initCustomCursor() {
  const cursorDot = document.querySelector('.custom-cursor-dot');
  const cursorRing = document.querySelector('.custom-cursor-ring');
  
  if (!cursorDot || !cursorRing) return;

  const isMobile = window.innerWidth < 768 || ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
  if (isMobile) {
    cursorDot.style.display = 'none';
    cursorRing.style.display = 'none';
    return;
  }

  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;
  });

  window.addEventListener('mousedown', () => {
    document.body.classList.add('cursor-clicking');
  });

  window.addEventListener('mouseup', () => {
    document.body.classList.remove('cursor-clicking');
  });

  const updateRing = () => {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;

    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;

    requestAnimationFrame(updateRing);
  };
  updateRing();

  window.addEventListener('mouseover', (e) => {
    const target = e.target;
    if (
      target.tagName === 'BUTTON' || 
      target.tagName === 'A' || 
      target.closest('button') || 
      target.closest('a') ||
      target.classList.contains('magnetic') ||
      target.closest('.magnetic') ||
      target.classList.contains('skill-tag') ||
      target.closest('.glass-card')
    ) {
      document.body.classList.add('cursor-hover');
    } else {
      document.body.classList.remove('cursor-hover');
    }
  });
}

function setupMusicToggle() {
  const soundBtn = document.getElementById('sound');
  if (!soundBtn) return;

  let audioCtx = null;
  let masterGainNode = null;
  let isPlaying = false;
  let oscillatorInterval = null;

  const playSynthGroove = async () => {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      masterGainNode = audioCtx.createGain();
      masterGainNode.connect(audioCtx.destination);
    }
    
    // Resume context if suspended
    if (audioCtx.state === 'suspended') {
      await audioCtx.resume();
    }
    
    // Set master volume to audible level
    masterGainNode.gain.setValueAtTime(0, audioCtx.currentTime);
    masterGainNode.gain.linearRampToValueAtTime(1, audioCtx.currentTime + 0.1);

    let step = 0;
    
    // Soothing ambient chord progression (sine waves)
    const chords = [
      [130.81, 164.81, 196.00, 246.94], // Cmaj7
      [110.00, 130.81, 164.81, 196.00], // Am7
      [87.31, 110.00, 130.81, 164.81],  // Fmaj7
      [98.00, 123.47, 146.83, 174.61]   // G7
    ];
    
    // Pentatonic scale notes for random chime bells
    const melodyNotes = [329.63, 392.00, 440.00, 523.25, 587.33, 659.25];

    // Swelling soft pad synth note
    const playPadNote = (freq, duration) => {
      if (!audioCtx || audioCtx.state === 'suspended') return;
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      
      // Swell attack and exponential release decay
      gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.08, audioCtx.currentTime + 0.6); 
      gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

      osc.connect(gainNode);
      gainNode.connect(masterGainNode);
      
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    };

    // Soft sparkling bell chime
    const playChimeNote = (freq) => {
      if (!audioCtx || audioCtx.state === 'suspended') return;
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      
      // Fast attack, long smooth decay
      gainNode.gain.setValueAtTime(0.06, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 2.0);

      osc.connect(gainNode);
      gainNode.connect(masterGainNode);
      
      osc.start();
      osc.stop(audioCtx.currentTime + 2.0);
    };

    // Progression runner
    const playNextBar = () => {
      if (!audioCtx || audioCtx.state === 'suspended') return;
      const currentChord = chords[step % chords.length];
      currentChord.forEach(freq => playPadNote(freq, 3.8));
      step++;
    };

    // Random chime runner
    const playRandomChime = () => {
      if (!audioCtx || audioCtx.state === 'suspended') return;
      // 65% chance for a sparse, natural breeze bell chime
      if (Math.random() < 0.65) {
        const randNote = melodyNotes[Math.floor(Math.random() * melodyNotes.length)];
        playChimeNote(randNote);
      }
    };

    // Run first notes immediately
    playNextBar();
    playRandomChime();

    // Trigger pad chords every 4 seconds, chimes every 1.6 seconds
    const padInterval = setInterval(playNextBar, 4000);
    const chimeInterval = setInterval(playRandomChime, 1600);

    // Save clearing callbacks
    oscillatorInterval = {
      clear: () => {
        clearInterval(padInterval);
        clearInterval(chimeInterval);
      }
    };
  };

  const stopSynthGroove = () => {
    if (oscillatorInterval && typeof oscillatorInterval.clear === 'function') {
      oscillatorInterval.clear();
      oscillatorInterval = null;
    }
    if (masterGainNode && audioCtx) {
      // Fade out quickly to avoid clicks
      masterGainNode.gain.setValueAtTime(masterGainNode.gain.value, audioCtx.currentTime);
      masterGainNode.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.15);
    }
    // Suspend audio context to release hardware resources and guarantee silence
    setTimeout(() => {
      if (audioCtx && audioCtx.state === 'running' && !isPlaying) {
        audioCtx.suspend();
      }
    }, 160);
  };

  soundBtn.addEventListener('click', async () => {
    isPlaying = !isPlaying;
    soundBtn.setAttribute('aria-pressed', isPlaying ? 'true' : 'false');
    
    if (isPlaying) {
      soundBtn.classList.add('playing');
      const hint = soundBtn.querySelector('.sound-hint');
      if (hint) hint.textContent = 'mute';
      await playSynthGroove();
    } else {
      soundBtn.classList.remove('playing');
      const hint = soundBtn.querySelector('.sound-hint');
      if (hint) hint.textContent = 'play';
      stopSynthGroove();
    }
  });
}

function setupExperienceShelf() {
  const shelf = document.querySelector('.experience-shelf');
  if (!shelf) return;

  let isDown = false;
  let startX;
  let scrollLeft;
  let isPaused = false;
  let scrollSpeed = 0.8; // px per tick (slow and smooth)
  let scrollInterval = null;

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

  // 3. Auto Scroll Interval Loop (Smooth tick scrolling)
  const startAutoScroll = () => {
    scrollInterval = setInterval(() => {
      if (isPaused) return;
      shelf.scrollLeft += scrollSpeed;
      // Loop back to start if reached the end
      if (shelf.scrollLeft >= shelf.scrollWidth - shelf.clientWidth - 1) {
        shelf.scrollLeft = 0;
      }
    }, 20);
  };

  startAutoScroll();
}

function setupRotatableCube() {
  const container = document.querySelector('.cube-container-horizontal');
  const cube = document.querySelector('.cube-container-horizontal .cube');
  if (!container || !cube) return;

  let isDragging = false;
  let previousMousePosition = { x: 0, y: 0 };
  let rotation = { x: -25, y: 35 }; // beautiful isometric rotation angle

  // Tick update loop for slow drift when not dragged
  const update = () => {
    if (!isDragging) {
      rotation.y += 0.20; // slow drift
      rotation.x += 0.08;
      cube.style.transform = `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`;
    }
    requestAnimationFrame(update);
  };
  update();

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






