import { projectCount } from "../../../data/projects";
import { LayoutDashboard, MessageCircle, Users } from "lucide-react";

const projectIcons = {
  ame: LayoutDashboard,
  twiller: MessageCircle,
  skillxchange: Users,
};

export default function ProjectCover({
  project,
  variant = "card",
  totalProjects = projectCount,
}) {
  const Icon = projectIcons[project.id] || LayoutDashboard;

  const isCaseStudy = variant === "case-study";

  const prefix = isCaseStudy ? "case-study-cover" : "mk-project-cover";

  return (
    <div className={prefix}>
      {project.image ? (
        <img
          src={project.image}
          alt={`${project.name} application screenshot`}
          className={isCaseStudy ? undefined : "mk-project-image"}
          loading={isCaseStudy ? "eager" : "lazy"}
          decoding="async"
        />
      ) : (
        <div className={isCaseStudy ? `${prefix}-inner` : `${prefix}-content`}>
          <div className={`${prefix}-top`}>
            <span>
              {isCaseStudy ? "MAALIK / SELECTED WORK" : "Selected work"}
            </span>

            <span>
              {isCaseStudy
                ? project.number
                : `${project.number} / ${String(totalProjects).padStart(
                    2,
                    "0",
                  )}`}
            </span>
          </div>

          <div className={`${prefix}-center`}>
            <div
              className={isCaseStudy ? `${prefix}-icon` : "mk-project-symbol"}
            >
              <Icon size={isCaseStudy ? 64 : 36} aria-hidden="true" />
            </div>

            <p className={isCaseStudy ? undefined : "mk-project-cover-name"}>
              {project.name}
            </p>

            {isCaseStudy ? (
              <span>{project.tagline}</span>
            ) : (
              <p className="mk-project-cover-tagline">{project.tagline}</p>
            )}
          </div>

          <div className={`${prefix}-bottom`}>
            <span>{project.category}</span>
            <span>MK.</span>
          </div>
        </div>
      )}
    </div>
  );
}
