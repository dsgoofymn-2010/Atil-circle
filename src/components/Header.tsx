import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { footer, nav, site, ui } from "../content";
import { useActiveSection } from "../hooks/useActiveSection";
import { useBodyScrollLock } from "../hooks/useBodyScrollLock";
import { trapTabKey } from "../utils/trapTabKey";
import { Close } from "./Icons";

const sectionIds = [
  "top",
  "story",
  "menu",
  "experience",
  "gallery",
  "contact",
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection(sectionIds, "top");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useBodyScrollLock(menuOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (menuOpen) {
      wasOpenRef.current = true;
      if (!dialog.open) dialog.showModal();
      const focusTarget = dialog.querySelector<HTMLElement>("[data-autofocus]");
      requestAnimationFrame(() => focusTarget?.focus());
    } else {
      if (dialog.open) dialog.close();
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        menuButtonRef.current?.focus();
      }
    }
  }, [menuOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1100) setMenuOpen(false);
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="shell site-header__inner">
        <a className="site-header__brand" href="#top">
          {site.name}
        </a>

        <nav className="site-header__nav" aria-label={ui.primaryNavLabel}>
          <ul>
            {nav.map((item) => {
              const isActive = item.href === `#${activeSection}`;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={isActive ? "is-active" : undefined}
                    aria-current={isActive ? "location" : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="site-header__actions">
          <a className="site-header__visit" href="#contact">
            {ui.findUs}
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            className="site-header__menu-button"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen(true)}
          >
            <span className="site-header__menu-lines" aria-hidden="true">
              <span />
              <span />
            </span>
            <span>Menu</span>
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        id="site-menu"
        className="mobile-menu"
        aria-label={ui.mobileMenuLabel}
        onKeyDown={(event) => trapTabKey(event.currentTarget, event)}
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
      >
        <div className="mobile-menu__inner">
          <div className="mobile-menu__top">
            <a className="mobile-menu__brand" href="#top" onClick={closeMenu}>
              {site.name}
            </a>
            <button
              type="button"
              className="mobile-menu__close"
              onClick={closeMenu}
              aria-label={ui.closeMenu}
              data-autofocus
            >
              <Close />
            </button>
          </div>

          <nav className="mobile-menu__nav" aria-label={ui.primaryNavLabel}>
            <ul>
              {nav.map((item, index) => {
                const isActive = item.href === `#${activeSection}`;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="mobile-menu__link"
                      onClick={closeMenu}
                      aria-current={isActive ? "location" : undefined}
                      style={{ "--i": index } as CSSProperties}
                    >
                      <span className="mobile-menu__num" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mobile-menu__foot">
            <p className="mobile-menu__note">{footer.blurb}</p>
            <a className="mobile-menu__cta" href="#contact" onClick={closeMenu}>
              {ui.findUs}
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
