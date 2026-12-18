// js/gallery.js
// Handles Highlights & Gallery bento grid rendering, category filtering, and interactive Lightbox modal.

export const galleryItems = [
  {
    id: "miro-meetup-01",
    image: "/images/gallery/miro-meetup-01-cover.jpg",
    photos: [
      {
        src: "/images/gallery/miro-meetup-01-cover.jpg",
        alt: "Miro Community Meetup #01 group photo with Miro screen at La Pino'z, Bhopal",
        caption: "Community group photo at Miro Community Meetup #01, La Pino'z, Bhopal"
      },
      {
        src: "/images/gallery/miro-meetup-01-session.jpg",
        alt: "Rajdeep Patel introducing Miro during Miro Community Meetup #01 at La Pino'z, Bhopal",
        caption: "Explaining Miro basics, collaborative boards, and student workflows at La Pino'z"
      },
      {
        src: "/images/gallery/miro-meetup-01-group.jpg",
        alt: "Attendees gathered at La Pino'z, Bhopal for Miro Community Meetup #01",
        caption: "Meetup attendees gathered around the Miro board session at La Pino'z, Bhopal"
      }
    ],
    category: "Events",
    categories: ["Events", "Meetups"],
    badge: "MEETUP #01",
    isHostedEvent: true,
    title: "Miro Community Meetup #01",
    role: "Host & Community Builder",
    platform: "Miro",
    venueLabel: "Venue",
    location: "La Pino'z, Bhopal",
    objectPosition: "center 35%",
    description: [
      "I hosted my first Miro Community Meetup at La Pino'z, Bhopal. During the session, I introduced students to Miro, explained what Miro is, demonstrated its basic features, and discussed how students can use collaborative whiteboards for brainstorming, planning, teamwork, organizing ideas, and improving productivity.",
      "The meetup was focused on helping beginners understand visual collaboration and explore practical ways to use Miro in their academic and creative work."
    ],
    size: "large",
    alt: "Miro Community Meetup #01 cover photograph at La Pino'z, Bhopal"
  },
  {
    id: "miro-meetup-02",
    image: "/images/gallery/miro-meetup-02-cover.jpg",
    photos: [
      {
        src: "/images/gallery/miro-meetup-02-cover.jpg",
        alt: "Miro Community Meetup #02 group photograph at Burger King, Bhopal",
        caption: "Community group photograph from Miro Community Meetup #02 at Burger King, Bhopal"
      },
      {
        src: "/images/gallery/miro-meetup-02-session.jpg",
        alt: "Students creating Miro accounts and practicing on laptops at Burger King, Bhopal",
        caption: "Hands-on session: 30+ students creating new Miro accounts and exploring boards"
      },
      {
        src: "/images/gallery/miro-meetup-02-talk.jpg",
        alt: "Rajdeep Patel leading Miro Community Meetup #02 at Burger King, Bhopal",
        caption: "Introducing Miro features, student benefits, and collaborative project workflows"
      }
    ],
    category: "Events",
    categories: ["Events", "Meetups"],
    badge: "MEETUP #02",
    isHostedEvent: true,
    title: "Miro Community Meetup #02",
    role: "Host & Community Builder",
    platform: "Miro",
    venueLabel: "Venue",
    location: "Burger King, Bhopal",
    objectPosition: "center 35%",
    stats: [
      { label: "Registrations", value: "60+" },
      { label: "Attendees", value: "40+" },
      { label: "New Accounts", value: "30+" }
    ],
    description: [
      "Hosted Miro Community Meetup #02 at Burger King, Bhopal, bringing together students interested in exploring collaborative tools and visual productivity.",
      "During the meetup, I introduced participants to Miro, explained its features, and gave them a practical opportunity to create their own Miro accounts and explore the platform."
    ],
    highlightsHeading: "The meetup achieved:",
    highlights: [
      "60+ registrations.",
      "40+ attendees.",
      "30+ new Miro accounts created.",
      "Participants got hands-on experience using Miro.",
      "Introduced students to Miro's student offers and benefits.",
      "Helped students understand how they can use Miro for brainstorming, collaboration, academic projects, and productivity."
    ],
    closingNote: "My focus was not just introducing another tool but helping students actually start using it.",
    size: "large",
    alt: "Miro Community Meetup #02 cover photograph at Burger King, Bhopal"
  },
  {
    id: "g1",
    image: "/images/gallery/speaking-stage.jpg",
    category: "Speaking",
    title: "",
    role: "Speaker",
    location: "Bhopal",
    year: "2026",
    objectPosition: "center 20%",
    description: "Speaking session on stage in Bhopal.",
    size: "tall",
    alt: "Rajdeep Patel speaking on stage with a microphone"
  },
  {
    id: "g1-builder-hub",
    image: "/images/gallery/speaking-builder-hub.jpg",
    category: "Speaking",
    title: "",
    role: "Speaker",
    location: "Bhopal",
    year: "2026",
    objectPosition: "center 30%",
    description: "Speaking session at a tech community meetup in Bhopal.",
    size: "tall",
    alt: "Rajdeep Patel speaking with a microphone at a community meetup"
  }
];

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeAssetUrl(url) {
  const str = String(url ?? '').trim();
  if (str.startsWith('/') && !str.startsWith('//')) return str;
  if (str.startsWith('https://')) return str;
  return '';
}

function getItemPhotos(item) {
  if (Array.isArray(item.photos) && item.photos.length > 0) {
    return item.photos;
  }
  return [{ src: item.image, alt: item.alt || item.title, caption: "" }];
}

function itemHasCategory(item, cat) {
  if (cat === 'All') return true;
  if (Array.isArray(item.categories) && item.categories.includes(cat)) return true;
  return item.category === cat;
}

export function initGallery() {
  const gridContainer = document.getElementById('gallery-grid');
  const filtersContainer = document.getElementById('gallery-filters');
  const lightbox = document.getElementById('gallery-lightbox');

  if (!gridContainer || !filtersContainer) return;

  let currentCategory = 'All';
  let currentFilteredItems = [...galleryItems];
  let lightboxIndex = null;
  let lightboxPhotoIndex = 0;

  // Render Category Filter Buttons
  const categories = ['All', 'Speaking', 'Meetups', 'Events'];

  filtersContainer.innerHTML = categories.map(cat => {
    const count = galleryItems.filter(i => itemHasCategory(i, cat)).length;
    const isActive = cat === currentCategory;
    return `
      <button class="gallery-filter-btn ${isActive ? 'active' : ''}" data-category="${cat}">
        <span>${cat}</span>
        <span class="count">${count}</span>
      </button>
    `;
  }).join('');

  // Add click listeners to filter buttons
  filtersContainer.querySelectorAll('.gallery-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedCat = btn.getAttribute('data-category');
      currentCategory = selectedCat;

      // Update active state
      filtersContainer.querySelectorAll('.gallery-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Update filtered items and re-render grid
      currentFilteredItems = galleryItems.filter(i => itemHasCategory(i, currentCategory));

      renderGrid();
    });
  });

  // Function to render the asymmetric bento grid
  function renderGrid() {
    gridContainer.style.opacity = '0';
    gridContainer.style.transform = 'translateY(10px)';

    setTimeout(() => {
      gridContainer.innerHTML = currentFilteredItems.map((item, index) => {
        const sizeClass = `size-${item.size || 'medium'}`;
        const hostedClass = item.isHostedEvent ? 'is-hosted-event' : '';
        const badgeText = escapeHtml(item.badge || item.category);
        const titleText = escapeHtml(item.title || '');
        const cardAriaLabel = titleText ? `View details for ${titleText}` : `View ${badgeText} photo`;
        const altText = escapeHtml(item.alt || item.title);
        const imageSrc = escapeHtml(safeAssetUrl(item.image));
        const photos = getItemPhotos(item);
        const safeObjPos = typeof item.objectPosition === 'string' && /^[a-z0-9%\s.-]+$/i.test(item.objectPosition)
          ? item.objectPosition
          : '';
        const objPos = safeObjPos ? `style="object-position: ${escapeHtml(safeObjPos)};"` : '';
        const metaParts = [item.role, item.location, item.year].filter(Boolean).map(escapeHtml);

        return `
          <div class="gallery-card glass-card ${sizeClass} ${hostedClass} tilt-element" data-index="${index}" tabindex="0" role="button" aria-label="${cardAriaLabel}">
            <div class="card-glow"></div>
            
            <div class="gallery-image-wrapper">
              <img 
                class="gallery-card-img"
                src="${imageSrc}" 
                alt="${altText}" 
                loading="lazy"
                decoding="async"
                ${objPos}
              />
              <div class="gallery-placeholder-fallback" style="display: none;">
                <div class="placeholder-hud-grid"></div>
                <div class="placeholder-top">
                  <span class="cat-pill">${badgeText}</span>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8">
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                    <circle cx="12" cy="13" r="4"/>
                  </svg>
                </div>
                <div class="placeholder-body">
                  <div class="cam-icon-box">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
                      <rect x="3" y="3" width="18" height="18" rx="3"/>
                      <circle cx="8.5" cy="8.5" r="1.5"/>
                      <polyline points="21 15 16 10 5 21"/>
                    </svg>
                  </div>
                  <span class="ph-label">[PHOTO PLACEHOLDER]</span>
                  <span class="ph-path">Add photo to: ${imageSrc}</span>
                </div>
                <div class="placeholder-bottom">
                  <span class="ph-title">${titleText}</span>
                  <span class="ph-meta">${metaParts.join(' · ')}</span>
                </div>
              </div>
            </div>

            ${item.isHostedEvent ? `
              <div class="gallery-hosted-pill">
                <span class="hosted-dot" aria-hidden="true"></span>
                <span>HOSTED EVENT${item.platform ? ` · ${escapeHtml(item.platform.toUpperCase())}` : ''}</span>
                ${photos.length > 1 ? `<span class="hosted-photos-count">${photos.length} PHOTOS</span>` : ''}
              </div>
            ` : ''}

            <div class="gallery-cat-badge ${item.badge ? 'is-meetup-badge' : ''}">${badgeText}</div>
            
            <div class="gallery-card-overlay">
              <div class="overlay-content">
                ${titleText ? `<h3 class="gallery-card-title">${titleText}</h3>` : ''}
                <div class="gallery-card-meta">
                  ${metaParts.map((part, idx) => `${idx > 0 ? '<span class="dot">•</span>' : ''}<span>${part}</span>`).join('')}
                </div>
              </div>
              <div class="zoom-btn-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="15 3 21 3 21 9"/>
                  <polyline points="9 21 3 21 3 15"/>
                  <line x1="21" y1="3" x2="14" y2="10"/>
                  <line x1="3" y1="21" x2="10" y2="14"/>
                </svg>
              </div>
            </div>
          </div>
        `;
      }).join('');

      gridContainer.querySelectorAll('.gallery-card-img').forEach(img => {
        img.addEventListener('error', () => {
          img.style.display = 'none';
          const fallback = img.nextElementSibling;
          if (fallback) fallback.style.display = 'flex';
        }, { once: true });
      });

      // Add click and keyboard listeners to open Lightbox
      gridContainer.querySelectorAll('.gallery-card').forEach(card => {
        const triggerOpen = () => {
          const index = parseInt(card.getAttribute('data-index'), 10);
          openLightbox(index);
        };
        card.addEventListener('click', triggerOpen);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            triggerOpen();
          }
        });
      });

      gridContainer.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      gridContainer.style.opacity = '1';
      gridContainer.style.transform = 'translateY(0)';
    }, 150);
  }

  // Initial Grid Render
  renderGrid();

  // LIGHTBOX LOGIC
  function openLightbox(index) {
    if (!lightbox || index < 0 || index >= currentFilteredItems.length) return;
    lightboxIndex = index;
    lightboxPhotoIndex = 0;
    updateLightbox();

    lightbox.classList.remove('hidden');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Lock scroll
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.add('hidden');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; // Unlock scroll
    lightboxIndex = null;
    lightboxPhotoIndex = 0;
  }

  function prevLightbox() {
    if (lightboxIndex === null) return;
    const item = currentFilteredItems[lightboxIndex];
    const photos = item ? getItemPhotos(item) : [];
    if (photos.length > 1) {
      lightboxPhotoIndex = (lightboxPhotoIndex - 1 + photos.length) % photos.length;
      updateLightboxPhoto(item);
      return;
    }
    lightboxIndex = (lightboxIndex - 1 + currentFilteredItems.length) % currentFilteredItems.length;
    lightboxPhotoIndex = 0;
    updateLightbox();
  }

  function nextLightbox() {
    if (lightboxIndex === null) return;
    const item = currentFilteredItems[lightboxIndex];
    const photos = item ? getItemPhotos(item) : [];
    if (photos.length > 1) {
      lightboxPhotoIndex = (lightboxPhotoIndex + 1) % photos.length;
      updateLightboxPhoto(item);
      return;
    }
    lightboxIndex = (lightboxIndex + 1) % currentFilteredItems.length;
    lightboxPhotoIndex = 0;
    updateLightbox();
  }

  function updateLightboxPhoto(item) {
    if (!lightbox || !item) return;
    const photos = getItemPhotos(item);
    const activePhoto = photos[lightboxPhotoIndex] || photos[0];
    if (!activePhoto) return;

    const imgEl = lightbox.querySelector('.lb-img');
    const fallbackEl = lightbox.querySelector('.lb-placeholder-fallback');
    const captionEl = lightbox.querySelector('.lb-photo-caption');
    const thumbsEl = lightbox.querySelector('.lb-thumbs');
    const counterEl = lightbox.querySelector('.lb-counter');

    if (imgEl && fallbackEl) {
      imgEl.classList.add('is-switching');
      imgEl.style.display = 'block';
      fallbackEl.style.display = 'none';
      imgEl.src = activePhoto.src;
      imgEl.alt = activePhoto.alt || item.alt || item.title;

      imgEl.onload = () => {
        requestAnimationFrame(() => imgEl.classList.remove('is-switching'));
      };
      imgEl.onerror = () => {
        imgEl.classList.remove('is-switching');
        imgEl.style.display = 'none';
        fallbackEl.style.display = 'flex';
        const pathSpan = fallbackEl.querySelector('.lb-path');
        const titleSpan = fallbackEl.querySelector('.lb-ph-title');
        if (pathSpan) pathSpan.textContent = activePhoto.src;
        if (titleSpan) titleSpan.textContent = item.title;
      };
    }

    if (captionEl) {
      if (activePhoto.caption) {
        captionEl.textContent = activePhoto.caption;
        captionEl.hidden = false;
      } else {
        captionEl.textContent = '';
        captionEl.hidden = true;
      }
    }

    if (thumbsEl) {
      if (photos.length > 1) {
        thumbsEl.hidden = false;
        thumbsEl.innerHTML = photos.map((photo, idx) => `
          <button
            type="button"
            class="lb-thumb ${idx === lightboxPhotoIndex ? 'active' : ''}"
            data-photo-index="${idx}"
            aria-label="View photo ${idx + 1} of ${photos.length}"
            aria-selected="${idx === lightboxPhotoIndex ? 'true' : 'false'}"
          >
            <img src="${escapeHtml(safeAssetUrl(photo.src))}" alt="${escapeHtml(photo.alt || item.title)}" loading="lazy" decoding="async" />
            <span class="lb-thumb-index">0${idx + 1}</span>
          </button>
        `).join('');

        thumbsEl.querySelectorAll('.lb-thumb').forEach(thumbBtn => {
          thumbBtn.addEventListener('click', () => {
            const nextIdx = parseInt(thumbBtn.getAttribute('data-photo-index'), 10);
            if (!Number.isNaN(nextIdx) && nextIdx !== lightboxPhotoIndex) {
              lightboxPhotoIndex = nextIdx;
              updateLightboxPhoto(item);
            }
          });
        });
      } else {
        thumbsEl.hidden = true;
        thumbsEl.innerHTML = '';
      }
    }

    if (counterEl) {
      if (photos.length > 1) {
        counterEl.textContent = `Photo ${lightboxPhotoIndex + 1} / ${photos.length}`;
      } else {
        counterEl.textContent = `${lightboxIndex + 1} / ${currentFilteredItems.length}`;
      }
    }
  }

  function updateLightbox() {
    if (!lightbox || lightboxIndex === null) return;
    const item = currentFilteredItems[lightboxIndex];
    if (!item) return;

    const photos = getItemPhotos(item);
    const titleEl = lightbox.querySelector('.lb-title');
    const catEls = lightbox.querySelectorAll('.lb-category');
    const roleEl = lightbox.querySelector('.lb-role');
    const platformRow = lightbox.querySelector('.lb-platform-row');
    const platformEl = lightbox.querySelector('.lb-platform');
    const locLabelEl = lightbox.querySelector('.lb-location-label');
    const locEl = lightbox.querySelector('.lb-location');
    const yearRow = lightbox.querySelector('.lb-year-row');
    const yearEl = lightbox.querySelector('.lb-year');
    const statsEl = lightbox.querySelector('.lb-stats');
    const descEl = lightbox.querySelector('.lb-desc');

    updateLightboxPhoto(item);

    if (titleEl) {
      titleEl.textContent = item.title || '';
      titleEl.hidden = !item.title;
    }
    catEls.forEach(el => {
      el.textContent = item.badge || item.category;
    });
    if (roleEl) roleEl.textContent = item.role;

    if (platformRow && platformEl) {
      if (item.platform) {
        platformRow.hidden = false;
        platformEl.textContent = item.platform;
      } else {
        platformRow.hidden = true;
      }
    }

    if (locLabelEl) {
      locLabelEl.textContent = `${item.venueLabel || 'Location'}:`;
    }
    if (locEl) locEl.textContent = item.location;

    if (yearRow && yearEl) {
      if (item.year) {
        yearRow.hidden = false;
        yearEl.textContent = item.year;
      } else {
        yearRow.hidden = true;
      }
    }

    if (statsEl) {
      if (Array.isArray(item.stats) && item.stats.length > 0) {
        statsEl.hidden = false;
        statsEl.innerHTML = item.stats.map(stat => `
          <div class="lb-stat-card">
            <span class="lb-stat-val">${escapeHtml(stat.value)}</span>
            <span class="lb-stat-label">${escapeHtml(stat.label)}</span>
          </div>
        `).join('');
      } else {
        statsEl.hidden = true;
        statsEl.innerHTML = '';
      }
    }

    if (descEl) {
      const paragraphs = Array.isArray(item.description) ? item.description : [item.description];
      descEl.innerHTML = '';
      paragraphs.filter(Boolean).forEach(text => {
        const p = document.createElement('p');
        p.textContent = text;
        descEl.appendChild(p);
      });

      if (Array.isArray(item.highlights) && item.highlights.length > 0) {
        if (item.highlightsHeading) {
          const heading = document.createElement('p');
          heading.className = 'lb-highlights-title';
          heading.textContent = item.highlightsHeading;
          descEl.appendChild(heading);
        }
        const ul = document.createElement('ul');
        ul.className = 'lb-highlights-list';
        item.highlights.forEach(point => {
          const li = document.createElement('li');
          li.textContent = point;
          ul.appendChild(li);
        });
        descEl.appendChild(ul);
      }

      if (item.closingNote) {
        const closing = document.createElement('p');
        closing.className = 'lb-closing-note';
        closing.textContent = item.closingNote;
        descEl.appendChild(closing);
      }
    }

    const prevBtns = lightbox.querySelectorAll('.lb-prev');
    const nextBtns = lightbox.querySelectorAll('.lb-next');
    const prevLabel = photos.length > 1 ? '← PREV PHOTO' : '← PREV';
    const nextLabel = photos.length > 1 ? 'NEXT PHOTO →' : 'NEXT →';
    prevBtns.forEach(btn => {
      if (btn.classList.contains('lb-footer-btn')) btn.textContent = prevLabel;
    });
    nextBtns.forEach(btn => {
      if (btn.classList.contains('lb-footer-btn')) btn.textContent = nextLabel;
    });
  }

  // Bind Lightbox buttons
  const lbCloseBtn = lightbox?.querySelector('.lb-close');
  const lbPrevBtns = lightbox?.querySelectorAll('.lb-prev');
  const lbNextBtns = lightbox?.querySelectorAll('.lb-next');

  lbCloseBtn?.addEventListener('click', closeLightbox);
  lbPrevBtns?.forEach(btn => btn.addEventListener('click', prevLightbox));
  lbNextBtns?.forEach(btn => btn.addEventListener('click', nextLightbox));

  // Close lightbox on backdrop click
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.classList.contains('lb-backdrop')) {
      closeLightbox();
    }
  });

  // Keyboard navigation
  window.addEventListener('keydown', (e) => {
    if (lightbox && !lightbox.classList.contains('hidden')) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevLightbox();
      if (e.key === 'ArrowRight') nextLightbox();
    }
  });

  // Mobile Touch Swipe support for Lightbox
  let touchStartX = 0;
  let touchEndX = 0;

  lightbox?.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  lightbox?.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    if (touchStartX - touchEndX > 50) {
      nextLightbox();
    } else if (touchEndX - touchStartX > 50) {
      prevLightbox();
    }
  }, { passive: true });
}
