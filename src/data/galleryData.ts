export type GalleryCategory = 'All' | 'Speaking' | 'Meetups' | 'Hackathons' | 'Community' | 'Events';

export interface GalleryItem {
  id: string;
  image: string;
  category: Exclude<GalleryCategory, 'All'>;
  title: string;
  role: string;
  location: string;
  year: string;
  description: string;
  size?: 'large' | 'tall' | 'wide' | 'medium' | 'small';
  alt: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Speaking',
  'Meetups',
  'Hackathons',
  'Community',
  'Events'
];

/**
 * HIGHLIGHTS & GALLERY DATA
 * 
 * HOW TO ADD YOUR OWN PHOTOS:
 * 1. Save your photos in the `public/images/gallery/` folder (e.g. `public/images/gallery/speaking-1.jpg`).
 * 2. Update the `image` field below with the relative path (e.g., `"/images/gallery/speaking-1.jpg"`).
 * 3. Adjust category, title, role, location, year, and description as needed.
 */
export const galleryData: GalleryItem[] = [
  {
    id: 'highlight-1',
    image: '/images/gallery/gsa-keynote.jpg',
    category: 'Speaking',
    title: 'GSA AI & Cloud Keynote',
    role: 'Speaker / Host',
    location: 'Bhopal',
    year: '2026',
    description: 'Delivered an interactive session on Generative AI pipelines and Google Cloud Arcade tools as Google Student Ambassador for tech enthusiasts.',
    size: 'large',
    alt: 'Rajdeep Patel delivering GSA AI Keynote in Bhopal'
  },
  {
    id: 'highlight-2',
    image: '/images/gallery/capgemini-lab.jpg',
    category: 'Events',
    title: 'Capgemini Codexperience Lab',
    role: 'Presenter',
    location: 'TIT Bhopal',
    year: '2026',
    description: 'Presented "The AI Revolution" to students and faculty, demonstrating live LLM agent orchestration and software growth automation.',
    size: 'tall',
    alt: 'Rajdeep Patel presenting at Capgemini Lab'
  },
  {
    id: 'highlight-3',
    image: '/images/gallery/mlhacks-hackathon.jpg',
    category: 'Hackathons',
    title: 'MLHacks AI Hackathon',
    role: 'Participant & Builder',
    location: 'Bhopal',
    year: '2026',
    description: 'Engineered OmniBiz AI Enterprise—a Kirana store AI business dashboard with 6 autonomous modules—in ~7 hours.',
    size: 'medium',
    alt: 'OmniBiz AI Hackathon build session'
  },
  {
    id: 'highlight-4',
    image: '/images/gallery/microsoft-build.jpg',
    category: 'Meetups',
    title: 'Microsoft Localhost Bhopal',
    role: 'Tech Speaker & Attendee',
    location: 'Bhopal',
    year: '2026',
    description: 'Engaged with developer communities on GitHub Copilot, Azure Cloud infrastructure, and AI Agent workflows.',
    size: 'wide',
    alt: 'Microsoft Localhost Bhopal Tech Meetup'
  },
  {
    id: 'highlight-5',
    image: '/images/gallery/miro-jam.jpg',
    category: 'Community',
    title: 'Miro Visual Collab Jam',
    role: 'Miro Meetup Ambassador',
    location: 'Bhopal',
    year: '2026',
    description: 'Facilitated visual strategy jams and workflow mapping sessions using Miro for developer teams and tech leads.',
    size: 'medium',
    alt: 'Miro Meetup Ambassador Jam in Bhopal'
  },
  {
    id: 'highlight-6',
    image: '/images/gallery/sygnifix-meet.jpg',
    category: 'Community',
    title: 'SYGNIFIX Dev Community Meet',
    role: 'Organizer & Founder',
    location: 'Bhopal',
    year: '2026',
    description: 'Hosted an open developer roundtable on custom SaaS architectures, outbound sales loops, and agentic workflows.',
    size: 'medium',
    alt: 'SYGNIFIX Developer Community Meetup'
  },
  {
    id: 'highlight-7',
    image: '/images/gallery/gsa-onboarding.jpg',
    category: 'Events',
    title: 'Google Ambassador Summit',
    role: 'Google Student Ambassador',
    location: 'India',
    year: '2026',
    description: 'Joined student ambassadors from across the nation for Google program alignment, AI roadmaps, and community leadership.',
    size: 'wide',
    alt: 'Google Student Ambassador Summit 2026'
  },
  {
    id: 'highlight-8',
    image: '/images/gallery/cloud-arcade.jpg',
    category: 'Meetups',
    title: 'Google Cloud Arcade Lab Jam',
    role: 'Lab Facilitator',
    location: 'Bhopal',
    year: '2026',
    description: 'Guided students through hands-on GCP lab deployments, cloud infrastructure badges, and real-time backend setups.',
    size: 'small',
    alt: 'Google Cloud Arcade Hands-on Lab Session'
  }
];
