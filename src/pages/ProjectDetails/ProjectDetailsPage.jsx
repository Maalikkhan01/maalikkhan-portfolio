import { useParams } from "react-router-dom";

import CaseStudy from "../../components/ui/CaseStudy/CaseStudy";

import { getProjectBySlug, getNextProject } from "../../data/projects";

import NotFoundPage from "../NotFound/NotFoundPage";

function ProjectDetailsPage() {
  const { slug } = useParams();

  const project = getProjectBySlug(slug);

  if (!project) {
    return <NotFoundPage />;
  }

  const nextProject = getNextProject(slug);

  return <CaseStudy project={project} nextProject={nextProject} />;
}

export default ProjectDetailsPage;
