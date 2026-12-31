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
    size: "large",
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
    objectPosition: "center 25%",
    description: "Speaking session at a tech community meetup in Bhopal.",
    size: "large",
    alt: "Rajdeep Patel speaking with a microphone at a community meetup"
  },
  {
    id: "swag-google-gemini",
    image: "/images/gallery/swag-google-gemini.jpg",
    category: "Swags & Rewards",
    badge: "GOOGLE",
    accentColor: "#4285f4",
    title: "Google Student Ambassador Kit",
    summary: "Bronze 'The Explorer' box, #TeamGemini notebook, tee, cap, keychains & pen.",
    role: "GSA 2026",
    platform: "Google Gemini",
    location: "India",
    year: "2026",
    description: [
      "#TeamGemini drop from the Google Student Ambassador 2026 program.",
      "Includes the Bronze 'The Explorer' box, #TeamGemini notebook, Google Student Ambassador 2026 t-shirt, embroidered cap, rocket and #TeamGemini keychains, and pen."
    ],
    alt: "Google Student Ambassador 2026 swag kit with bronze box, notebook, tee, cap, keychains, and pen"
  },
  {
    id: "swag-claude",
    image: "/images/gallery/swag-claude.jpg",
    category: "Swags & Rewards",
    badge: "CLAUDE",
    accentColor: "#d97757",
    title: "Claude & Anthropic Swags",
    summary: "Mug, cap, keychain, pen, stickers, lanyards & Bhopal Impact Lab / Build Day badges.",
    role: "Community Builder",
    platform: "Anthropic Claude",
    location: "Bhopal",
    year: "2026",
    description: [
      "Collected across Anthropic Claude community builds and Bhopal Impact Lab events.",
      "Includes a Claude coffee mug, white Claude cap, mascot keychain, Anthropic pen, sticker collection, orange lanyards, and event ID badges (Attendee, Volunteer, Crew, and Fable 5.1 Build Day)."
    ],
    alt: "Claude and Anthropic swags including mug, cap, keychain, pen, stickers, lanyards, and event badges"
  },
  {
    id: "swag-google-cloud",
    image: "/images/gallery/swag-google-cloud.jpg",
    category: "Swags & Rewards",
    badge: "CLOUD ARCADE",
    accentColor: "#34a853",
    title: "Google Cloud Arcade Kit",
    summary: "Google Cloud tee, vacuum bottle, Arcade coaster, Cloud badge & skills stickers.",
    role: "Arcade Facilitator",
    platform: "Google Cloud",
    location: "India",
    year: "2026",
    description: [
      "Google Cloud Skills Arcade rewards earned through completing cloud labs and facilitating community quests.",
      "Includes the Google Cloud t-shirt, vacuum-insulated bottle and box, Arcade coaster, Cloud badge, and Google Skills Arcade stickers."
    ],
    alt: "Google Cloud Arcade swags with t-shirt, vacuum bottle, coaster, badge, and stickers"
  },
  {
    id: "swag-miro",
    image: "/images/gallery/swag-miro.jpg",
    category: "Swags & Rewards",
    badge: "MIRO",
    accentColor: "#ffd02f",
    title: "Miro Meetup Ambassador Kit",
    summary: "Miro Meetups tee, official welcome card & keyboard-shortcut sticker sheets.",
    role: "Miro Ambassador",
    platform: "Miro",
    location: "Bhopal",
    year: "2026",
    description: [
      "Welcome swag kit received from the Miro Community Team for hosting Miro Community Meetups in Bhopal.",
      "Includes the Miro Meetups t-shirt, official welcome card, and Miro keyboard-shortcut sticker sheets."
    ],
    alt: "Miro Meetup Ambassador swag kit with t-shirt, welcome card, and shortcut stickers"
  },
  {
    id: "swag-microsoft-build",
    image: "/images/gallery/swag-microsoft-build.jpg",
    category: "Swags & Rewards",
    badge: "MICROSOFT",
    accentColor: "#00a4ef",
    title: "Microsoft Build // Bhopal",
    summary: "Event t-shirt, personalized attendee ID badge, Build medal & lanyards.",
    role: "Attendee & Builder",
    platform: "Microsoft Build",
    location: "Bhopal",
    year: "2026",
    description: [
      "Event swag and recognition from Microsoft Build // localhost: Bhopal 2026.",
      "Includes the event t-shirt, personalized ID badge, Build medal, and lanyards."
    ],
    alt: "Microsoft Build localhost Bhopal 2026 tee, ID badge, medal, and lanyards"
  },
  {
    id: "swag-laptop-stickers",
    image: "/images/gallery/swag-laptop-stickers.jpg",
    category: "Swags & Rewards",
    badge: "STICKER WALL",
    accentColor: "#a855f7",
    title: "Builder Laptop Sticker Wall",
    summary: "GSA, Claude, Gemini, Copilot, AWS, MLH, Miro, Unstop, Cloud & Azure stickers.",
    role: "Builder Setup",
    platform: "Tech Communities",
    location: "Bhopal",
    year: "2026",
    description: "Every program, hackathon, and tech community milestone represented on my Victus laptop: Google Student Ambassador, Claude, Anthropic, Gemini, GitHub Copilot Dev Days, AWS, MLH Learn, Miro, Unstop #BeUnstoppable, Google Cloud, Azure, AI, and DEV.",
    alt: "Victus laptop covered with developer, AI, cloud, and community stickers"
  },
  {
    id: "swag-dump-2026",
    image: "/images/gallery/swag-dump-2026.jpg",
    category: "Swags & Rewards",
    badge: "AWS & 2026",
    accentColor: "#ff9900",
    title: "AWS re:Invent & Swag Dump",
    summary: "AWS re:Invent tee alongside Microsoft Build, Miro Meetups & sticker pack.",
    role: "Community Builder",
    platform: "AWS, Microsoft & Miro",
    location: "India",
    year: "2026",
    description: "2026 swag roundup featuring the AWS re:Invent t-shirt alongside the Microsoft Build kit, Miro Meetups tee, and Hacktoberfest/DEV/MLH sticker pack.",
    alt: "2026 swag dump collage showing AWS re:Invent tee, Microsoft Build kit, Miro Meetups tee, and stickers"
  },
  {
    id: "swag-stickers-mlh",
    image: "/images/gallery/swag-stickers-mlh.jpg",
    category: "Swags & Rewards",
    badge: "MLH & OSS",
    accentColor: "#6366f1",
    title: "Hacktoberfest, DEV & MLH Pack",
    summary: "Hacktoberfest 2026, DEV badge, MLH 2027 Season & Major League Hacking stickers.",
    role: "Hackathon Builder",
    platform: "MLH & Hacktoberfest",
    location: "India",
    year: "2026",
    description: "Close-up of Hacktoberfest 2026, DEV, MLH 2027 Hackathon Season, and Major League Hacking stickers collected through hackathons and open-source events.",
    alt: "Hacktoberfest 2026, DEV, MLH 2027 Hackathon Season, and Major League Hacking stickers"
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
  const swagsSubsection = document.getElementById('swags-subsection');
  const swagsHeader = document.getElementById('swags-header');
  const swagsGrid = document.getElementById('swags-grid');
  const filtersContainer = document.getElementById('gallery-filters');
  const lightbox = document.getElementById('gallery-lightbox');

  if (!gridContainer || !filtersContainer) return;

  let currentCategory = 'All';
  let currentFilteredItems = [...galleryItems];
  let lightboxIndex = null;
  let lightboxPhotoIndex = 0;

  const isSwagItem = (item) => item.category === 'Swags & Rewards';
  const safeAccent = (color) => (typeof color === 'string' && /^#[0-9a-f]{3,8}$/i.test(color) ? color : '#a855f7');

  // Render Category Filter Buttons
  const categories = ['All', 'Speaking', 'Meetups', 'Events', 'Swags & Rewards'];

  filtersContainer.innerHTML = categories.map(cat => {
    const count = galleryItems.filter(i => itemHasCategory(i, cat)).length;
    const isActive = cat === currentCategory;
    const safeCat = escapeHtml(cat);
    return `
      <button class="gallery-filter-btn ${isActive ? 'active' : ''}" data-category="${safeCat}">
        <span>${safeCat}</span>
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

  // Function to render the photo bento grid + dedicated Swags & Rewards showcase cards
  function renderGrid() {
    const eventItems = currentFilteredItems
      .map((item, globalIndex) => ({ item, globalIndex }))
      .filter(({ item }) => !isSwagItem(item));
    const swagItems = currentFilteredItems
      .map((item, globalIndex) => ({ item, globalIndex }))
      .filter(({ item }) => isSwagItem(item));

    gridContainer.style.opacity = '0';
    gridContainer.style.transform = 'translateY(10px)';
    if (swagsSubsection) {
      swagsSubsection.style.opacity = '0';
      swagsSubsection.style.transform = 'translateY(10px)';
    }

    setTimeout(() => {
      // 1. Render Events, Meetups & Speaking bento grid
      if (eventItems.length > 0) {
        gridContainer.hidden = false;
        gridContainer.innerHTML = eventItems.map(({ item, globalIndex }) => {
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
            <div class="gallery-card glass-card ${sizeClass} ${hostedClass} tilt-element" data-index="${globalIndex}" tabindex="0" role="button" aria-label="${cardAriaLabel}">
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
                  </div>
                  <div class="placeholder-body">
                    <span class="ph-label">[PHOTO PLACEHOLDER]</span>
                    <span class="ph-path">${imageSrc}</span>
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
      } else {
        gridContainer.hidden = true;
        gridContainer.innerHTML = '';
      }

      // 2. Render dedicated Swags & Rewards showcase cards
      if (swagsSubsection && swagsGrid) {
        if (swagItems.length > 0) {
          swagsSubsection.hidden = false;
          if (swagsHeader) {
            swagsHeader.hidden = eventItems.length === 0;
          }
          swagsGrid.innerHTML = swagItems.map(({ item, globalIndex }) => {
            const accent = safeAccent(item.accentColor);
            const badgeText = escapeHtml(item.badge || 'SWAG');
            const titleText = escapeHtml(item.title || '');
            const summaryText = escapeHtml(item.summary || '');
            const roleText = escapeHtml(item.role || '');
            const yearText = escapeHtml(item.year || '');
            const altText = escapeHtml(item.alt || item.title);
            const imageSrc = escapeHtml(safeAssetUrl(item.image));

            return `
              <article class="swag-card glass-card" data-index="${globalIndex}" tabindex="0" role="button" aria-label="View details for ${titleText}" style="--swag-accent: ${accent};">
                <div class="swag-media">
                  <img
                    class="swag-img"
                    src="${imageSrc}"
                    alt="${altText}"
                    loading="lazy"
                    decoding="async"
                  />
                  <span class="swag-badge">
                    <span class="swag-badge-dot" aria-hidden="true"></span>
                    ${badgeText}
                  </span>
                  <span class="swag-zoom" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2">
                      <polyline points="15 3 21 3 21 9"/>
                      <polyline points="9 21 3 21 3 15"/>
                      <line x1="21" y1="3" x2="14" y2="10"/>
                      <line x1="3" y1="21" x2="10" y2="14"/>
                    </svg>
                  </span>
                </div>
                <div class="swag-body">
                  <div class="swag-body-top">
                    <div class="swag-title-row">
                      <h4 class="swag-title">${titleText}</h4>
                      ${yearText ? `<span class="swag-year">${yearText}</span>` : ''}
                    </div>
                    ${summaryText ? `<p class="swag-summary">${summaryText}</p>` : ''}
                  </div>
                  <div class="swag-footer">
                    <span class="swag-role">${roleText}</span>
                    <span class="swag-cta">
                      <span>View</span>
                      <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2">
                        <line x1="7" y1="17" x2="17" y2="7"/>
                        <polyline points="7 7 17 7 17 17"/>
                      </svg>
                    </span>
                  </div>
                </div>
              </article>
            `;
          }).join('');
        } else {
          swagsSubsection.hidden = true;
          swagsGrid.innerHTML = '';
        }
      }

      gridContainer.querySelectorAll('.gallery-card-img').forEach(img => {
        img.addEventListener('error', () => {
          img.style.display = 'none';
          const fallback = img.nextElementSibling;
          if (fallback) fallback.style.display = 'flex';
        }, { once: true });
      });

      // Bind Lightbox open handlers for both bento cards and swag cards
      const bindCardOpen = (el) => {
        const triggerOpen = () => {
          const index = parseInt(el.getAttribute('data-index'), 10);
          openLightbox(index);
        };
        el.addEventListener('click', triggerOpen);
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            triggerOpen();
          }
        });
      };

      gridContainer.querySelectorAll('.gallery-card').forEach(bindCardOpen);
      swagsGrid?.querySelectorAll('.swag-card').forEach(bindCardOpen);

      gridContainer.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      gridContainer.style.opacity = '1';
      gridContainer.style.transform = 'translateY(0)';
      if (swagsSubsection) {
        swagsSubsection.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        swagsSubsection.style.opacity = '1';
        swagsSubsection.style.transform = 'translateY(0)';
      }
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
