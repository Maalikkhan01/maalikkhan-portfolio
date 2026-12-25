import ameCaseStudy from "./caseStudies/ame";
import twillerCaseStudy from "./caseStudies/twiller";
import skillxchangeCaseStudy from "./caseStudies/skillxchange";

export const projects = [
  {
    id: "ame",

    ...ameCaseStudy,

    slug: "ame-billing-erp",
    number: "01",
    name: "AME Billing ERP",
    category: "Business Software",
    type: "Full Stack Application",
    featured: true,

    tagline: "Simplifying everyday retail operations.",

    description:
      "A full-stack billing and business management application designed for small retail businesses. It brings billing, inventory, customer accounts, payments, and reporting into a centralized system.",

    problem:
      "Managing billing, inventory, customer balances, and payments separately can make everyday retail operations difficult to organize.",

    solution:
      "A centralized application that brings essential retail management workflows together through a unified interface.",

    features: [
      "Billing & invoice generation",
      "Customer & ledger management",
      "Inventory management",
      "Sales & due reports",
      "Payment & return management",
    ],

    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "React Router",
      "Axios",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "bcryptjs",
      "Helmet",
    ],

    github: "https://github.com/Maalikkhan01/ame-billing-erp",

    demo: null,
    image: null,
  },

  {
    id: "twiller",

    ...twillerCaseStudy,

    slug: "twiller",
    number: "02",
    name: "Twiller",
    category: "Social Platform",
    type: "Full Stack Application",
    featured: false,

    tagline: "Exploring real-time social experiences.",

    description:
      "A full-stack social networking application combining content publishing, social engagement, authenticated real-time messaging, user profiles, privacy controls, and multilingual interfaces.",

    problem:
      "Interactive social applications require coordination between authentication, content management, social relationships, privacy, and real-time communication.",

    solution:
      "A modular application combining Next.js, Express APIs, Firebase authentication, MongoDB, and Socket.IO, with centralized content visibility and authenticated social interactions.",

    features: [
      "Social feed & content publishing",
      "Likes, reposts & bookmarks",
      "Threaded replies, quotes & polls",
      "Search, hashtags & content discovery",
      "Follow & unfollow functionality",
      "Real-time direct messaging",
      "Message request management",
      "Keyword notifications",
      "User profiles & privacy controls",
      "Image & audio upload integration",
      "Multilingual interface",
      "Account recovery & login history",
    ],

    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Firebase",
      "Firebase Admin",
      "Socket.IO",
      "Axios",
      "Zod",
      "Multer",
      "ImgBB",
      "Cloudinary",
      "Resend",
      "Twilio",
      "i18next",
    ],

    github: "https://github.com/Maalikkhan01/Twiller",

    demo: null,
    image: null,
  },

  {
    id: "skillxchange",

    ...skillxchangeCaseStudy,

    slug: "skillxchange",
    number: "03",
    name: "SkillXchange",
    category: "Community Platform",
    type: "Full Stack Application",
    featured: false,

    tagline: "Connecting people through shared skills.",

    description:
      "A peer-to-peer learning platform combining reciprocal skill matching, user profiles, match request management, real-time messaging, and browser-based collaboration prototypes.",

    problem:
      "Individuals who want to learn new skills often struggle to discover suitable learning partners, identify reciprocal teaching opportunities, and coordinate collaborative learning sessions.",

    solution:
      "A modular Django application that connects users through complementary skills, structured match requests, persistent messaging, and WebRTC-based collaboration prototypes.",

    features: [
      "User authentication & profiles",
      "Offered & required skill management",
      "Reciprocal skill matching",
      "Match request management",
      "User & skill discovery",
      "Database-backed notifications",
      "WebSocket messaging",
      "Persistent chat history",
      "WebRTC video calling prototype",
      "Screen sharing prototype",
    ],

    technologies: [
      "Python",
      "Django",
      "Django Channels",
      "Django ORM",
      "Django Templates",
      "SQLite",
      "HTML",
      "CSS",
      "JavaScript",
      "WebSocket",
      "WebRTC",
      "ASGI",
    ],

    github:
      "https://github.com/Maalikkhan01/SkillXchange-Local-Telent-Barter-Hub-",

    demo: null,
    image: null,
  },
];

export const featuredProject = projects.find((project) => project.featured);

export const additionalProjects = projects.filter(
  (project) => !project.featured,
);

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug) {
  const index = projects.findIndex((project) => project.slug === slug);

  if (index === -1 || projects.length < 2) {
    return undefined;
  }

  return projects[(index + 1) % projects.length];
}

export function getProjectCategories() {
  return [...new Set(projects.map((project) => project.category))];
}

export const projectCount = projects.length;

export default projects;
