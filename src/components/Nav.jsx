import { useState } from "react";
import { WHATSAPP_MESSAGE, waLink } from "../data";
import WhatsAppIcon from "./WhatsAppIcon";
const links = [["Home","#home"],["About","#about"],["Transformations","#results"],["My Journey","#journey"],["Personal Training","#training"],["Contact","#contact"]];
function ThemeIcon({ theme }) {
  return theme === "light" ? (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </svg>
  ) : (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
      <path d="M20.2 15.4A8.8 8.8 0 0 1 8.6 3.8 8.9 8.9 0 1 0 20.2 15.4Z" />
    </svg>
  );
}

export default function Nav({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const whatsappHref = waLink(WHATSAPP_MESSAGE);
  return (
    <nav aria-label="Primary navigation" onKeyDown={(event) => { if (event.key === "Escape") setOpen(false); }}><div className="wrap">
      <a className="logo" href="#home">SURYA<span>.</span></a>
      <button className="burger" aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} aria-controls="primary-links" onClick={() => setOpen(!open)}>{open ? "×" : "☰"}</button>
      <div id="primary-links" className={"links" + (open ? " open" : "")}>
        {links.map(([t, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}
        {whatsappHref && <a className="nav-whatsapp" href={whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Chat with Surya on WhatsApp" title="Chat with Surya on WhatsApp" onClick={() => setOpen(false)}>
          <WhatsAppIcon />
        </a>}
        <button className="theme-toggle" type="button" onClick={onToggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`} title={`${theme === "light" ? "Light" : "Dark"} mode`}>
          <ThemeIcon theme={theme} />
          <span>{theme === "light" ? "Light" : "Dark"}</span>
        </button>
        <a className="btn nav-cta" href="#contact" onClick={() => setOpen(false)}>BOOK A CONSULTATION</a>
      </div>
    </div></nav>
  );
}
