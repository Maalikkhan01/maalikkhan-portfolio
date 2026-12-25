import { siteConfig } from "../config/site";

export const contactInfo = {
  email: siteConfig.email,
  location: siteConfig.location,
  availability: "Available for opportunities",
  description:
    "Open to internships, entry-level roles, and collaborative development projects.",
};

export const socialLinks = [
  {
    id: "github",
    label: "GitHub",
    url: siteConfig.social.github,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    url: siteConfig.social.linkedin,
  },
];

export const contactSubjects = [
  "Job opportunity",
  "Internship opportunity",
  "Freelance project",
  "Project collaboration",
  "General inquiry",
];
