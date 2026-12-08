import { ArrowRight } from "lucide-react";
import { INSTAGRAM_URL } from "../../data/navigation";

interface SectionHeadProps {
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  ctaLabel: string;
  ctaHref?: string;
}

/** Header standar tiap section dengan eyebrow, judul 2 baris, dan tombol lihat semua. */
export function SectionHead({
  eyebrow,
  titleLine1,
  titleLine2,
  ctaLabel,
  ctaHref = INSTAGRAM_URL,
}: SectionHeadProps) {
  return (
    <div className="section-head">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>
          {titleLine1}
          <br />
          {titleLine2}
        </h2>
      </div>
      <a className="view-all" href={ctaHref} target="_blank" rel="noreferrer">
        {ctaLabel} <ArrowRight />
      </a>
    </div>
  );
}
