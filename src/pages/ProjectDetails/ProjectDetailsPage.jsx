import { useParams } from "react-router-dom";

import CaseStudy from "../../components/ui/CaseStudy/CaseStudy";

import { projects } from "../../data/projects";

import NotFoundPage from "../NotFound/NotFoundPage";

function ProjectDetailsPage() {
  const { slug } = useParams();

  const projectIndex = projects.findIndex((project) => project.slug === slug);

  if (projectIndex === -1) {
    return <NotFoundPage />;
  }

  const project = projects[projectIndex];

  const nextProject =
    projects.length > 1 ? projects[(projectIndex + 1) % projects.length] : null;

  return <CaseStudy project={project} nextProject={nextProject} />;
}

export default ProjectDetailsPage;
