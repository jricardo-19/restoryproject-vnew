import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS_DATA } from "../data/projects";
import type { ProjectItem } from "../types";
import { LazyImage } from "../components/common/LazyImage";
import { SectionHead } from "../components/common/SectionHead";

interface ProjectsSectionProps { onOpenGallery: (images: string[], index?: number) => void; }

/** Karya terpilih. Gambar detail tetap dimuat hanya saat kartu dipilih. */
export function ProjectsSection({ onOpenGallery }: ProjectsSectionProps) {
  const [openingId, setOpeningId] = useState<string | null>(null);
  const handleCardClick = async (project: ProjectItem) => {
    if (openingId) return;
    setOpeningId(project.id);
    try { onOpenGallery(await project.loadImages(), 0); }
    catch (error) { console.error("Gagal memuat foto proyek:", error); }
    finally { setOpeningId(null); }
  };

  return (
    <section className="projects" id="projects">
      <SectionHead eyebrow="ARSIP KARYA" titleLine1="Cerita yang" titleLine2="Pernah Kami Abadikan." ctaLabel="Lihat Instagram" />
      <div className="project-row">
        {PROJECTS_DATA.map((project, index) => (
          <button type="button" className="project-card" key={project.id}
            onClick={() => void handleCardClick(project)} disabled={openingId !== null}
            aria-label={`Buka galeri ${project.title}`} aria-busy={openingId === project.id}>
            <LazyImage src={project.cover} alt="" />
            <span className="project-overlay" aria-hidden="true">
              <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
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
