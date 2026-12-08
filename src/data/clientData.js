import mrunal from "../assets/images/projects/client/client1.png";
import vibgyor from "../assets/images/projects/client/client2.png";

/*
  Client Works cards, in display order (left to right from lg).

  - `summary` is the short line shown on the card (clamped to 2 lines);
    `description` keeps the full text.
  - `tint` is the card's background colour.
  - `imagePosition` is the CSS object-position for the screenshot, which is
    cropped to fill a tall frame: it picks the part of the shot to keep.
*/

const clientData = [
  {
    id: 1,

    title: "Mrunal K Portfolio",

    summary:
      "A Figma-to-React portfolio with case study pages, built for desktop and mobile.",

    description:
      "A personal portfolio for a client, designed in Figma and built from the design in React. It has a home page, an about page and in-depth case study pages, with desktop and mobile layouts.",

    stack: ["React", "Vite", "Figma"],

    live: "https://mrunalk.vercel.app/",

    image: mrunal,

    imagePosition: "left top",

    tint: "#EFEBE6",

    alt: "Mrunal K portfolio home page: a dark grid layout with the heading “Hello! I’m Mrunal.” and a Selected Works preview",
  },

  {
    id: 2,

    title: "Vibgyor Equator",

    summary:
      "A Sanity-powered site for a Mumbai antiques, rare coins and gemstones boutique.",

    description:
      "A website for a luxury antiques, rare coins and gemstones boutique in Santacruz East, Mumbai. The client can add and update products and images without touching code using Sanity, and there's a special date and serial number enquiry form.",

    stack: ["React", "TypeScript", "Sanity CMS"],

    live: "https://vibgyor-equator.vercel.app/",

    image: vibgyor,

    imagePosition: "45% top",

    tint: "#F3EADF",

    alt: "Vibgyor Equator home page hero: “Where rare meets rare.” beside photos of antique coins, stamps and emerald jewellery",
  },
];

export default clientData;
