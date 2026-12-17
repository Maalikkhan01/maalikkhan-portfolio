export const projects = [
  {
    id: "ame",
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

    technologies: ["React", "Node.js", "Express.js", "MongoDB"],

    github: "https://github.com/Maalikkhan01/ame-billing-erp",

    demo: null,
    image: null,
  },

  {
    id: "twiller",
    slug: "twiller",
    number: "02",
    name: "Twiller",
    category: "Social Platform",
    type: "Web Application",
    featured: false,

    tagline: "Exploring real-time social experiences.",

    description:
      "A Twitter-inspired social media application exploring modern web development, authentication, backend integration, and real-time communication.",

    problem:
      "Building interactive social applications requires coordination between user interfaces, authentication, and real-time communication.",

    solution:
      "A social media application designed to explore these requirements using modern web technologies.",

    features: [
      "Social media interface",
      "Firebase Admin integration",
      "Real-time notifications",
    ],

    technologies: ["Next.js", "Firebase", "Socket.io"],

    github: "https://github.com/Maalikkhan01/Twiller",

    demo: null,
    image: null,
  },

  {
    id: "skillxchange",
    slug: "skillxchange",
    number: "03",
    name: "SkillXchange",
    category: "Community Platform",
    type: "Web Application",
    featured: false,

    tagline: "Connecting people through shared skills.",

    description:
      "A Django-based skill exchange platform concept designed to help people discover complementary skills, connect with others, and exchange knowledge.",

    problem:
      "People who want to learn new skills may struggle to find others willing to exchange their knowledge and abilities.",

    solution:
      "A community-oriented platform concept for discovering skills, managing profiles, and connecting potential learning partners.",

    features: [
      "User profiles",
      "Skill management",
      "Skill matching",
      "Community interaction",
    ],

    technologies: ["Python", "Django", "SQLite"],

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

export default projects;
