import { Fragment } from "react";
import { FOOTER_DATA } from "../../data/footer";
import { PHONE_DISPLAY } from "../../data/navigation";
import logoRs from "../../asset/logo-rs/logo-rs-hitam.png";

/** Footer halaman dengan logo resmi, motto, info kontak lokal, dan hak cipta. */
export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <a href="/#home" className="logo" aria-label="Restory Project — Beranda">
          <img src={logoRs} alt="Restory Project" className="logo-img" />
        </a>
        <div className="footer-motto">
          {FOOTER_DATA.motto.map((word, index) => (
            <Fragment key={word}>
              {index > 0 && <i>•</i>}
              <span>{word}</span>
            </Fragment>
          ))}
        </div>
        <small>WhatsApp: {PHONE_DISPLAY} · {FOOTER_DATA.copyright}</small>
      </div>
    </footer>
  );
}

export default Footer;
