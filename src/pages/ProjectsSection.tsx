import { ArrowUpRight } from "lucide-react";
import { PROJECTS_DATA } from "../data/projects";
import type { ProjectItem } from "../types";
import { LazyImage } from "../components/common/LazyImage";
import { SectionHead } from "../components/common/SectionHead";

interface ProjectsSectionProps {
  onOpenGallery: (images: string[], index?: number) => void;
}

/**
 * Daftar proyek terpilih per sekolah.
 * Foto detail proyek baru di-import secara dinamis ketika card diklik.
 */
export function ProjectsSection({ onOpenGallery }: ProjectsSectionProps) {
  const handleCardClick = async (project: ProjectItem) => {
    const images = await project.loadImages();
    onOpenGallery(images, 0);
  };

  return (
    <section className="projects" id="projects">
      <SectionHead
        eyebrow="SELECTED PROJECTS"
        titleLine1="Our Journey"
        titleLine2="in Creating Impact."
        ctaLabel="View All Projects"
      />
      <div className="project-row">
        {PROJECTS_DATA.map((project, index) => (
          <div
            className="project-card"
            key={project.id}
            onClick={() => void handleCardClick(project)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                void handleCardClick(project);
              }
            }}
          >
            <LazyImage src={project.cover} alt={project.title} />
            <div className="project-overlay">
              <span className="project-index">0{index + 1}</span>
              <div className="project-info">
                <small className="project-tag">{project.tag}</small>
                <strong className="project-title">{project.title}</strong>
              </div>
              <span className="project-arrow">
                <ArrowUpRight />
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection;
