import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS_DATA } from "../data/projects";
import type { ProjectItem } from "../types";
import { LazyImage } from "../components/common/LazyImage";
import { SectionHead } from "../components/common/SectionHead";

interface ProjectsSectionProps {
  onOpenGallery: (images: string[], index?: number) => void;
}

/** Daftar proyek terpilih; foto detail hanya dimuat saat proyek dipilih. */
export function ProjectsSection({ onOpenGallery }: ProjectsSectionProps) {
  const [openingId, setOpeningId] = useState<string | null>(null);

  const handleCardClick = async (project: ProjectItem) => {
    if (openingId) return;
    setOpeningId(project.id);
    try {
      const images = await project.loadImages();
      onOpenGallery(images, 0);
    } catch (error) {
      console.error("Gagal memuat foto proyek:", error);
    } finally {
      setOpeningId(null);
    }
  };

  return (
    <section className="projects" id="projects" aria-labelledby="projects-heading">
      <SectionHead
        eyebrow="SELECTED PROJECTS"
        titleLine1="Our Journey"
        titleLine2="in Creating Impact."
        ctaLabel="View All Projects"
      />
      <div className="project-row">
        {PROJECTS_DATA.map((project, index) => (
          <button
            type="button"
            className="project-card"
            key={project.id}
            onClick={() => void handleCardClick(project)}
            disabled={openingId !== null}
            aria-label={`Buka galeri ${project.title}`}
            aria-busy={openingId === project.id}
          >
            <LazyImage src={project.cover} alt="" />
            <span className="project-overlay" aria-hidden="true">
              <span className="project-index">0{index + 1}</span>
              <span className="project-info">
                <small className="project-tag">{project.tag}</small>
                <strong className="project-title">{project.title}</strong>
              </span>
              <span className="project-arrow"><ArrowUpRight /></span>
            </span>
            {openingId === project.id && <span className="project-loading">Memuat foto…</span>}
          </button>
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection;
