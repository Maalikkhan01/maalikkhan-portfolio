# Abdul Maalik Khan — Developer Portfolio

A personal developer portfolio showcasing my projects, technical skills,
education, internship experience, and professional development.

Built with React and Vite, with a focus on responsive design,
maintainable architecture, accessibility, and practical functionality.

## Live Website

https://maalikkhan-portfolio.vercel.app

## Features

- Responsive desktop and mobile layouts
- Dark and light theme with persistent preferences
- Dedicated projects and about pages
- Detailed engineering case studies
- Project technology and category information
- Education and internship experience
- Certifications and achievements
- Resume download functionality
- Contact form with Web3Forms and hCaptcha
- Custom page transitions and 404 page
- Application-level error boundary

## Technology Stack

| Category        | Technologies              |
| --------------- | ------------------------- |
| Frontend        | React, JavaScript, Vite   |
| Styling         | Tailwind CSS, CSS         |
| Routing         | React Router              |
| Animation       | Framer Motion             |
| Icons           | Lucide React, React Icons |
| Contact Service | Web3Forms, hCaptcha       |
| Code Quality    | Oxlint, Prettier          |
| Deployment      | Vercel                    |

## Featured Projects

### AME Billing ERP

A full-stack retail billing and business management application covering
inventory, invoicing, customer accounts, payments, and reporting.

### Twiller

A full-stack social networking application exploring content publishing,
social engagement, real-time messaging, authentication, and privacy controls.

### SkillXchange

A Django-based peer-to-peer learning platform featuring skill matching,
user profiles, messaging, and collaboration prototypes.

## Project Structure

```text
src/
├── components/
│   ├── layout/
│   ├── sections/
│   └── ui/
├── config/
├── context/
├── data/
│   └── caseStudies/
├── hooks/
├── pages/
├── services/
├── styles/
├── utils/
├── App.jsx
├── index.css
└── main.jsx

public/
├── images/
├── resume/
└── favicon.svg
```

## Getting Started

### Prerequisites

- Node.js 24.x recommended
- npm
- Git

### Installation

```bash
git clone https://github.com/Maalikkhan01/maalikkhan-portfolio.git
cd maalikkhan-portfolio
npm ci
```

### Environment Configuration

Create a `.env.local` file in the project root using `.env.example`
as a reference.

```env
VITE_WEB3FORMS_ACCESS_KEY=your_access_key
```

A valid Web3Forms access key is required for contact form delivery.
CAPTCHA verification must also be configured for the intended website domain.

Variables prefixed with `VITE_` are exposed to the browser bundle.
Never store private server credentials in these variables.

Keep local environment files out of version control.

### Start the Development Server

```bash
npm run dev
```

Open:

```text
http://127.0.0.1:5173
```

## Available Scripts

| Command                | Description                            |
| ---------------------- | -------------------------------------- |
| `npm run dev`          | Start the development server           |
| `npm run build`        | Create the production build            |
| `npm run preview`      | Preview the production build           |
| `npm run lint`         | Run Oxlint                             |
| `npm run lint:fix`     | Fix supported lint issues              |
| `npm run format`       | Format project files                   |
| `npm run format:check` | Verify code formatting                 |
| `npm run check`        | Run lint, formatting checks, and build |

## Deployment

The portfolio is deployed on Vercel using the `main` branch.

- Framework: Vite
- Install command: `npm ci`
- Build command: `npm run build`
- Output directory: `dist`

The `vercel.json` configuration supports client-side routing.

Required environment variables must be configured in Vercel
before deploying the contact form.

## Development Workflow

- `main`: Production-ready version
- `develop/v2`: Development and ongoing improvements

Changes are developed and verified before merging into `main`.

## Author

**Abdul Maalik Khan**

Full Stack Developer | MCA Student

- GitHub: https://github.com/Maalikkhan01
- LinkedIn: https://www.linkedin.com/in/abdul-maalik-khan/
- Portfolio: https://maalikkhan-portfolio.vercel.app
