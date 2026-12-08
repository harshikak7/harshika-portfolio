import mrunal from "../assets/images/projects/client/client1.png";
import vibgyor from "../assets/images/projects/client/client2.png";

/*
  Client Works cards, in display order (left to right from lg).
  `live` is optional; a missing link isn't rendered.
*/

const clientData = [
  {
    id: 1,

    title: "Mrunal K Portfolio",

    description:
      "A personal portfolio for a client, designed in Figma and built from the design in React. It has a home page, an about page and in-depth case study pages, with desktop and mobile layouts.",

    stack: ["React", "Vite", "Figma"],

    live: "https://mrunalk.vercel.app/",

    image: mrunal,

    alt: "Mrunal K portfolio home page: a dark grid layout with the heading “Hello! I’m Mrunal.” and a Selected Works preview",
  },

  {
    id: 2,

    title: "Vibgyor Equator",

    description:
      "A website for a luxury antiques, rare coins and gemstones boutique in Santacruz East, Mumbai. The client can add and update products and images without touching code using Sanity, and there's a special date and serial number enquiry form.",

    stack: ["React", "TypeScript", "Sanity CMS"],

    live: "https://vibgyor-equator.vercel.app/",

    image: vibgyor,

    alt: "Vibgyor Equator home page hero: “Where rare meets rare.” beside photos of antique coins, stamps and emerald jewellery",
  },
];

export default clientData;
