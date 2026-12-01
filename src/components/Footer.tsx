import { contact, footer, nav, site, ui } from "../content";
import { ArrowUp, ArrowUpRight } from "./Icons";
import { Editable } from "./Editable";

export function Footer() {
  const instagramUrl = contact.instagramUrl.trim();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="site-footer__top">
          <a className="site-footer__wordmark" href="#top">
            {site.name}
          </a>
          <p className="site-footer__tagline">{footer.tagline}</p>
        </div>

        <div className="site-footer__main">
          <nav className="site-footer__nav" aria-label={ui.footerNavLabel}>
            <p className="site-footer__label">{footer.navLabel}</p>
            <ul>
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-footer__social">
            <p className="site-footer__label">{footer.instagramLabel}</p>
            {instagramUrl ? (
              <a
                className="site-footer__social-link"
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
              >
                {contact.instagramHandle}
                <ArrowUpRight />
              </a>
            ) : (
              <p className="site-footer__social-link site-footer__social-link--pending">
                <Editable value={contact.instagramHandle} />
              </p>
            )}
            <p className="site-footer__blurb">{footer.blurb}</p>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copyright">
            © {year} {site.name}
          </p>
          <a className="site-footer__top-link" href="#top">
            {ui.backToTop}
            <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
