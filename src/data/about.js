import { siteConfig } from "../config/site";
export const aboutProfile = {
  name: siteConfig.name,

  role: siteConfig.title,

  headline: "Curiosity drives me. Building defines me.",

  paragraphs: [
    `I'm ${siteConfig.name}, a Computer Applications graduate currently pursuing a Master of Computer Applications at Devi Ahilya Vishwavidyalaya (DAVV), Indore.`,

    "My interests lie in full-stack development, business software, and digital product development. I enjoy understanding how applications work across the entire stack, from user interfaces to backend logic and databases.",

    "Through projects such as AME Billing ERP, Twiller, and SkillXchange, I have explored business workflows, application architecture, real-time functionality, and database management.",

    "My approach is simple: understand the problem, build a practical solution, and continuously improve it through learning and iteration.",
  ],

  education: {
    degree: "Master of Computer Applications",
    institution: "DAVV, Indore",
    duration: "2026 - Present",
    status: "Currently pursuing",
  },

  focusAreas: [
    "Full Stack Development",
    "Business Software",
    "Product Development",
  ],
};

export const aboutPrinciples = [
  {
    id: "engineering",
    number: "01",
    title: "Engineering mindset",
    description:
      "Understanding how systems work and aiming for clean, maintainable solutions.",
  },

  {
    id: "problem-solving",
    number: "02",
    title: "Problem-first approach",
    description:
      "Focusing on practical requirements before choosing technologies and implementation.",
  },

  {
    id: "learning",
    number: "03",
    title: "Continuous improvement",
    description:
      "Developing stronger technical skills through projects, experimentation, and feedback.",
  },
];
