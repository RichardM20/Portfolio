import { useEffect, useRef, useState } from "react";
import { Mail, Menu, Moon, Sun, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/ThemeContext";
import { contactEmail } from "@/lib/config/personal";
import { LanguageSelector } from "./LanguageSelector";

export function Header() {
  const { copy } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menu.current?.focus();
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <header ref={header} className="site-header">
      <a href="#main" className="skip-link">
        {copy.nav.skip}
      </a>
      <div className="wrap header-inner">
        <a
          className="wordmark"
          href="#inicio"
          aria-label={copy.nav.home}
          onClick={() => setOpen(false)}
        >
          <span className="wordmark-initials">rm</span>
          <span className="wordmark-name">Richard Morales</span>
        </a>
        <nav
          id="main-nav"
          className="main-nav"
          data-open={open}
          aria-label={copy.nav.menu}
        >
          <a href="#experiencia" onClick={() => setOpen(false)}>
            {copy.nav.experience}
          </a>
          <a href="#proyectos" onClick={() => setOpen(false)}>
            {copy.nav.projects}
          </a>
          <a href="#perfil" onClick={() => setOpen(false)}>
            {copy.nav.about}
          </a>
          <a
            className="nav-email"
            href={`mailto:${contactEmail}`}
            onClick={() => setOpen(false)}
          >
            {copy.contact.email}
          </a>
        </nav>
        <div className="header-controls">
          <LanguageSelector />
          <button
            className="icon-control"
            onClick={toggleTheme}
            aria-label={isDark ? copy.nav.light : copy.nav.dark}
          >
            {isDark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a
            className="button primary header-contact"
            href={`mailto:${contactEmail}`}
          >
            <Mail size={17} aria-hidden="true" />
            {copy.contact.email}
          </a>
          <button
            ref={menu}
            className="icon-control mobile-toggle"
            aria-label={copy.nav.menu}
            aria-controls="main-nav"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
    </header>
  );
}
