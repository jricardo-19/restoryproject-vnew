import { ArrowRight } from "lucide-react";
import { ABOUT_DATA } from "../data/about";
import { LazyImage } from "../components/common/LazyImage";
import { TornEdge } from "../components/common/TornEdge";

/** Section profil singkat & kolase polaroid Restory Project. */
export function AboutSection() {
  const { images } = ABOUT_DATA;

  return (
    <section className="about" id="about">
      <div className="about-collage">
        <div className="about-background">
          <LazyImage src={images.background.src} alt={images.background.alt} />
        </div>
        <div className="polaroid">
          <div className="polaroid-photo">
            <LazyImage src={images.team.src} alt={images.team.alt} />
          </div>
          <span className="polaroid-caption">{ABOUT_DATA.polaroidCaption}</span>
        </div>
        <TornEdge className="about-tear" />
      </div>

      <div className="about-copy">
        <span className="eyebrow">{ABOUT_DATA.eyebrow}</span>
        <h2>
          {ABOUT_DATA.headingLine1}
          <br />
          {ABOUT_DATA.headingLine2}
        </h2>
        <p>{ABOUT_DATA.description}</p>
        <a href={ABOUT_DATA.ctaHref} className="outline-button">
          {ABOUT_DATA.ctaLabel} <ArrowRight />
        </a>
      </div>

      <div className="brush-mark" aria-hidden="true">
        RS
      </div>
      <div className="about-scratch" />
    </section>
  );
}

export default AboutSection;
