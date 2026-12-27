import { ArrowUpRight, Clock, Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import {
  INSTAGRAM_URL,
  LOCATION_URL,
  PHONE_DISPLAY,
  STUDIO_ADDRESS,
  STUDIO_EMAIL,
  STUDIO_HOURS,
  WHATSAPP_URL,
} from "../data/navigation";
import { CONTACT_DATA } from "../data/contact";
import { LazyImage } from "../components/common/LazyImage";

/** Section Contact dengan akses langsung WhatsApp, Instagram, Lokasi, dan info NAP lokal. */
export function ContactSection() {
  return (
    <section className="connect" id="contact">
      <div className="connect-inner">
        <div className="connect-image reveal-item">
          <LazyImage src={CONTACT_DATA.image.src} alt={CONTACT_DATA.image.alt} />
        </div>

        <div className="connect-copy">
          <span className="eyebrow">{CONTACT_DATA.eyebrow}</span>
          <h2>{CONTACT_DATA.heading}</h2>
          <p className="connect-desc">{CONTACT_DATA.description}</p>

          <div className="contact-channels">
            <a
              className="contact-channel-row reveal-item"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-channel-icon" aria-hidden="true">
                <MessageCircle />
              </span>
              <span className="contact-channel-meta">
                <small>{CONTACT_DATA.whatsappLabel} · {PHONE_DISPLAY}</small>
                <strong>{CONTACT_DATA.whatsappValue}</strong>
              </span>
              <ArrowUpRight className="contact-channel-arrow" aria-hidden="true" />
            </a>

            <a
              className="contact-channel-row reveal-item"
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-channel-icon" aria-hidden="true">
                <Instagram />
              </span>
              <span className="contact-channel-meta">
                <small>{CONTACT_DATA.instagramLabel}</small>
                <strong>{CONTACT_DATA.instagramValue}</strong>
              </span>
              <ArrowUpRight className="contact-channel-arrow" aria-hidden="true" />
            </a>

            <a
              className="contact-channel-row reveal-item"
              href={LOCATION_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-channel-icon" aria-hidden="true">
                <MapPin />
              </span>
              <span className="contact-channel-meta">
                <small>{CONTACT_DATA.locationLabel}</small>
                <strong>{CONTACT_DATA.locationValue}</strong>
                <span className="contact-nap-sub">{STUDIO_ADDRESS}</span>
              </span>
              <ArrowUpRight className="contact-channel-arrow" aria-hidden="true" />
            </a>
          </div>

          <div className="contact-nap-meta">
            <span><Mail aria-hidden="true" /> {STUDIO_EMAIL}</span>
            <span><Clock aria-hidden="true" /> {STUDIO_HOURS}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
