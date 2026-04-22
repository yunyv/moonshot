import {
  footerColumns,
  icpLinks,
  logoDataUri,
  socialLinks,
} from "../data/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-glow" aria-hidden="true" />
      <div className="site-shell site-footer-inner">
        <div className="site-footer-top">
          <div className="site-footer-brand">
            <div className="site-footer-brand-info">
              <img className="site-footer-logo" src={logoDataUri} alt="Moonshot AI" />
              <div className="site-footer-copy">
                <p>Copyright © 2023-2026 Moonshot AI. All Rights Reserved.</p>
                <p>Co-created with Kimi K2.6</p>
              </div>
            </div>

            <div className="site-footer-socials">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  className="site-footer-social"
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.label}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="site-footer-columns">
            {footerColumns.map((column) => (
              <div key={column.title} className="site-footer-column">
                <h3>{column.title}</h3>
                {column.links.map((link) => (
                  <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                    {link.label}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="site-footer-bottom">
        {icpLinks.map((item, index) => (
          <span key={item.label}>
            <a href={item.href} target="_blank" rel="noreferrer">
              {item.label}
            </a>
            {index < icpLinks.length - 1 ? <span className="site-footer-sep">|</span> : null}
          </span>
        ))}
      </div>
    </footer>
  );
}
