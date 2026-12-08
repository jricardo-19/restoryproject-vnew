import { Fragment } from "react";
import { LazyImage } from "../common/LazyImage";
import { FOOTER_DATA } from "../../data/footer";

/** Footer halaman dengan gambar latar monokrom, motto, dan hak cipta. */
export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-bg">
        <LazyImage src={FOOTER_DATA.backgroundSrc} alt="" aria-hidden="true" />
        <div className="footer-bg-shade" />
      </div>
      <div className="footer-inner">
        <a href="#home" className="logo">
          <span className="logo-symbol">
            R<span>S</span>
          </span>
          <span className="logo-type">
            RESTORY
            <br />
            PROJECT
          </span>
        </a>
        <div className="footer-motto">
          {FOOTER_DATA.motto.map((word, index) => (
            <Fragment key={word}>
              {index > 0 && <i>•</i>}
              <span>{word}</span>
            </Fragment>
          ))}
        </div>
        <small>{FOOTER_DATA.copyright}</small>
      </div>
    </footer>
  );
}

export default Footer;
