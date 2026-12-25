export const siteConfig = {
  name: "Abdul Maalik Khan",
  brand: "maalik.",
  title: "Full Stack Developer",
  url: "https://maalikkhan-portfolio.vercel.app",
  email: "abdulmaalikkhan1010@gmail.com",
  location: "Madhya Pradesh, India",

  social: {
    github: "https://github.com/Maalikkhan01",
    linkedin: "https://www.linkedin.com/in/abdul-maalik-khan/",
  },

  resume: {
    url: "/resume/Abdul_Maalik_Khan.pdf",
    filename: "Abdul_Maalik_Khan.pdf",
  },

  assets: {
    profileImage: "/images/maalik-profile.png",
    favicon: "/favicon.svg",
  },
};

export const navigationLinks = [
  { label: "Home", to: "/" },
  { label: "Work", to: "/projects" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/#contact" },
];

export default siteConfig;
