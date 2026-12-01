import {
  faReact, faWordpress, faShopify, faHtml5, faCss3Alt, faJsSquare, faBootstrap
} from '@fortawesome/free-brands-svg-icons';
import {
  faLaptopCode, faShoppingCart, faMobileAlt, faPalette, faCode, faServer, faDatabase, faExternalLinkAlt
} from '@fortawesome/free-solid-svg-icons';

import projectImg from "../assets/images/acp.png"; // Apni actual image ka path dein

export const projects = [
  {
    id: 1,
    title: "Custom React.js Dashboard",
    description: "A scalable, responsive admin dashboard built with React.js, featuring dynamic data rendering via REST APIs, advanced state management, and reusable UI components.",
    image: projectImg, // Yahan apni image ka variable dalain
    technologies: ["React", "JavaScript", "REST APIs", "SCSS"],
    icon: faReact,
    gradient: "from-[#d6b46a] to-[#b8944a]",
    github: "https://github.com/HassanDurrani",
    live: "#",
    status: 'Completed',
    statusColor: 'green',
  },
  {
    id: 2,
    title: "Custom WordPress Theme",
    description: "A fully custom WordPress theme built from scratch using PHP, ACF, and Gutenberg blocks. Optimized for speed, SEO, and seamless content management.",
    image: projectImg,
    technologies: ["WordPress", "PHP", "ACF", "JavaScript"],
    icon: faWordpress,
    gradient: "from-[#e4c47f] to-[#d6b46a]",
    github: "https://github.com/HassanDurrani",
    live: "#",
    status: 'Completed',
    statusColor: 'green',
  },
  {
    id: 3,
    title: "Shopify eCommerce Store",
    description: "Customized a Shopify Dawn theme for a fashion brand, adding bespoke sections, product templates, collection layouts, and custom Liquid logic for dynamic cart features.",
    image: projectImg,
    technologies: ["Shopify", "Liquid", "CSS3", "JavaScript"],
    icon: faShopify,
    gradient: "from-[#c9a558] to-[#d6b46a]",
    github: "https://github.com/HassanDurrani",
    live: "#",
    status: 'Completed',
    statusColor: 'green',
  },
  {
    id: 4,
    title: "WooCommerce Storefront",
    description: "Developed a high-converting WooCommerce store with custom product pages, checkout flow optimization, and integration of secure payment gateways.",
    image: projectImg,
    technologies: ["WordPress", "WooCommerce", "PHP", "Bootstrap"],
    icon: faShoppingCart,
    gradient: "from-[#d6b46a] to-[#8f6f2e]",
    github: "https://github.com/HassanDurrani",
    live: "#",
    status: 'Completed',
    statusColor: 'green',
  },
  {
    id: 5,
    title: "React Native Mobile UI",
    description: "Built a cross-platform mobile UI using React Native, focusing on smooth layout behavior, API-based data handling, and reusable mobile interface components.",
    image: projectImg,
    technologies: ["React Native", "JavaScript", "REST APIs"],
    icon: faMobileAlt,
    gradient: "from-[#e4c47f] to-[#d6b46a]",
    github: "https://github.com/HassanDurrani",
    live: "#",
    status: 'In Progress',
    statusColor: 'yellow',
  },
  {
    id: 6,
    title: "Figma to React Web App",
    description: "Converted complex Figma designs into a pixel-perfect, highly responsive React.js application with reusable components and cross-browser compatibility.",
    image: projectImg,
    technologies: ["React", "Figma", "Tailwind CSS", "HTML5"],
    icon: faPalette,
    gradient: "from-[#d6b46a] to-[#7a5e24]",
    github: "https://github.com/HassanDurrani",
    live: "#",
    status: 'Completed',
    statusColor: 'green',
  }
];