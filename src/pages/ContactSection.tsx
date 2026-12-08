import { Instagram } from "lucide-react";
import { INSTAGRAM_URL } from "../data/navigation";
import { CONTACT_DATA } from "../data/contact";
import { LazyImage } from "../components/common/LazyImage";
import { TornEdge } from "../components/common/TornEdge";

/** Section ajakan terhubung melalui Instagram resmi Restory Project. */
export function ContactSection() {
  return (
    <section className="connect" id="contact">
      <div className="connect-image">
        <LazyImage src={CONTACT_DATA.image.src} alt={CONTACT_DATA.image.alt} />
        <TornEdge className="connect-tear" />
        <span className="connect-brush">R</span>
      </div>
      <div className="connect-copy">
        <span className="eyebrow">{CONTACT_DATA.eyebrow}</span>
        <h2>{CONTACT_DATA.heading}</h2>
        <a
          className="instagram-button"
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noreferrer"
        >
          <Instagram /> {CONTACT_DATA.handle}
        </a>
      </div>
    </section>
  );
}

export default ContactSection;
