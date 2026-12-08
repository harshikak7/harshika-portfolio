// ---------- Tab Muncher ----------
import tab1 from "../assets/images/projects/tabmuncher/tab1.png";
import tab2 from "../assets/images/projects/tabmuncher/tab2.png";
import tab3 from "../assets/images/projects/tabmuncher/tab3.png";
import tab4 from "../assets/images/projects/tabmuncher/tab4.png";
// tab5.png is an exact copy of tab4.png, so it is left out.
// import tab5 from "../assets/images/projects/tabmuncher/tab5.png";
import tab6 from "../assets/images/projects/tabmuncher/tab6.png";
import tab7 from "../assets/images/projects/tabmuncher/tab7.png";

// ---------- GoPratle ----------
import gp1 from "../assets/images/projects/gopratle/gopratle1.webp";
import gp2 from "../assets/images/projects/gopratle/gopratle2.png";
import gp3 from "../assets/images/projects/gopratle/gopratle3.png";
import gp4 from "../assets/images/projects/gopratle/gopratle4.png";
import gp5 from "../assets/images/projects/gopratle/gopratle5.png";
// import gp6 from "../assets/images/projects/gopratle/gopratle6.png";
import gp7 from "../assets/images/projects/gopratle/gopratle7.webp";

// ---------- Vinyl ----------
import vinyl1 from "../assets/images/projects/vinyl/vinyl1.png";
import vinyl2 from "../assets/images/projects/vinyl/vinyl2.png";
import vinyl3 from "../assets/images/projects/vinyl/vinyl3.png";
import vinyl4 from "../assets/images/projects/vinyl/vinyl4.png";
import vinyl5 from "../assets/images/projects/vinyl/vinyl5.png";
import vinyl6 from "../assets/images/projects/vinyl/vinyl6.png";

// ---------- Patholab ----------
import patho1 from "../assets/images/projects/patholab/patho1.png";
import patho2 from "../assets/images/projects/patholab/patho2.png";
import patho3 from "../assets/images/projects/patholab/patho3.png";
import patho4 from "../assets/images/projects/patholab/patho4.png";
import patho5 from "../assets/images/projects/patholab/patho5.png";
import patho6 from "../assets/images/projects/patholab/patho6.png";

/*
  Array order = order of the stacked cards (later cards stack on top).
  `live` and `github` are both optional; a missing one isn't rendered.
  Gallery `type` sets image height (see ProjectGallery.jsx); unknown
  types fall back to "desktop".
  Set `framed: true` on gallery images that DON'T already have the grey
  device bezel baked into the file; the gallery then draws a matching one.
*/

const projectData = [
  {
    id: 4,

    title: "Tab Muncher",

    subtitle: "Desktop Pet + Chrome Extension",

    year: "2026",

    category: "App Development & Design",

    accent: "#2E7D4F",

    description:
      "A tiny desktop pet that sits on your Chrome tabs and eats the ones you close, paired with a Chrome extension that connects it to your browser. I built the app and designed the mascot crew, UI and landing page end to end.",

    stack: ["Tauri", "React", "TypeScript", "Chrome Extension"],

    live: "https://tab-muncher.vercel.app",

    gallery: [
      { id: 1, image: tab1, type: "hero", framed: true, alt: "Tab Muncher landing page hero: Close a tab. Feed your pet." },
      { id: 2, image: tab2, type: "mobile", framed: true, alt: "Sal the salamander pet card" },
      { id: 3, image: tab3, type: "desktop", framed: true, alt: "Meet the pets section with all five mascots" },
      { id: 4, image: tab4, type: "mobile", framed: true, alt: "Nori the narwhal pet card" },
      { id: 5, image: tab7, type: "desktop", framed: true, alt: "What your pet does section" },
      { id: 6, image: tab6, type: "mobile", framed: true, alt: "Iggy the iguana pet card" },
    ],
  },

  {
    id: 1,

    title: "GoPratle",

    subtitle: "UI/UX Design for an Event Discovery Startup",

    year: "2025",

    category: "UI/UX Design",

    accent: "#3B82F6",

    description:
      "Designed the end-to-end user experience for GoPratle, an event discovery startup focused on connecting users with local events and experiences. ",

    stack: [
      "User Research",
      "Wireframing",
      "User Flows",
      "UI Design",
      "Responsive Design",
      "Figma",
    ],

    live: "https://gopratle.com/",

    gallery: [
      { id: 1, image: gp1, type: "hero" },
      { id: 2, image: gp2, type: "desktopTall" },
      { id: 3, image: gp3, type: "desktop" },
      { id: 4, image: gp4, type: "mobile" },
      { id: 5, image: gp5, type: "mobile" },
      // { id: 6, image: gp6, type: "desktopTall" },
      { id: 7, image: gp7, type: "desktop" },
    ],
  },

  {
    id: 3,

    title: "Patholab",

    subtitle: "Pathology Booking System",

    year: "2024",

    category: "Full Stack Development",

    accent: "#10B981",

    description:
      "A complete pathology booking platform where users can browse tests, schedule appointments and manage bookings through a responsive interface.",

    stack: ["React", "Tailwind CSS", "JavaScript", "Node.js", "MongoDB"],

    github: "https://github.com/harshikak7/patholab",

    live: "https://patholab-system.vercel.app/",

    gallery: [
      { id: 1, image: patho1, type: "desktop" },
      { id: 2, image: patho2, type: "small" },
      { id: 3, image: patho3, type: "desktopWide" },
      { id: 4, image: patho4, type: "small" },
      { id: 5, image: patho5, type: "desktop" },
      { id: 6, image: patho6, type: "mobile" },
    ],
  },

  {
    id: 2,

    title: "Vinyl",

    subtitle: "Animated Landing Experience",

    year: "2025",

    category: "Frontend Development",

    accent: "#9333EA",

    description:
      "A premium editorial-inspired landing page featuring smooth GSAP animations, immersive scrolling and modern interaction design.",

    stack: ["React", "GSAP", "Tailwind CSS", "Vite"],

    github: "https://github.com/harshikak7/viny.co",

    live: "https://viny-co.vercel.app/",

    gallery: [
      { id: 1, image: vinyl1, type: "hero" },
      { id: 2, image: vinyl2, type: "small" },
      { id: 3, image: vinyl3, type: "desktop" },
      { id: 4, image: vinyl4, type: "mobile" },
      { id: 5, image: vinyl5, type: "desktopWide" },
      { id: 6, image: vinyl6, type: "hero" },
    ],
  },
];

export default projectData;
