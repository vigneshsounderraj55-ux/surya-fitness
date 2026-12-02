import { useEffect, useRef, useState } from "react";
import { WHATSAPP_MESSAGE, waLink } from "../data";
import WhatsAppIcon from "./WhatsAppIcon";

export default function WhatsAppButton() {
  const buttonRef = useRef(null);
  const [isObstructed, setIsObstructed] = useState(false);
  const href = waLink(WHATSAPP_MESSAGE);

  useEffect(() => {
    const button = buttonRef.current;
    const form = document.querySelector("#contact form");
    if (!button) return undefined;

    let frame = 0;
    const checkOverlap = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const buttonRect = button.getBoundingClientRect();
        const targets = document.querySelectorAll([
          "#contact form input",
          "#contact form select",
          "#contact form textarea",
          "#contact form button",
          "#contact form .form-status",
          ".hero-actions .btn",
          ".journey-image-button",
          ".journey-card-heading",
          ".journey-description",
          ".journey-lightbox[open]",
          ".cmp",
          ".transformation-card-copy",
          ".service-image-frame",
          "#services .card .in",
          ".about-video-frame",
          ".whatsapp-contact",
          ".links.open a",
          ".links.open button",
        ].join(","));
        const overlaps = Array.from(targets).some((element) => {
          const rect = element.getBoundingClientRect();
          const style = window.getComputedStyle(element);
          return rect.width > 0 && rect.height > 0
            && style.display !== "none" && style.visibility !== "hidden" && style.opacity !== "0"
            && rect.right > buttonRect.left && rect.left < buttonRect.right
            && rect.bottom > buttonRect.top && rect.top < buttonRect.bottom;
        });
        setIsObstructed(overlaps);
      });
    };

    const resizeObserver = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(checkOverlap);
    if (form) resizeObserver?.observe(form);
    const mutationObserver = new MutationObserver(checkOverlap);
    if (form) mutationObserver.observe(form, { childList: true, subtree: true, attributes: true, characterData: true });
    window.addEventListener("scroll", checkOverlap, { passive: true });
    window.addEventListener("resize", checkOverlap);
    checkOverlap();

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener("scroll", checkOverlap);
      window.removeEventListener("resize", checkOverlap);
    };
  }, []);

  if (!href) return null;

  return (
    <a ref={buttonRef} className={`whatsapp-float${isObstructed ? " is-obstructed" : ""}`} href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat with Surya on WhatsApp">
      <WhatsAppIcon />
      <span className="whatsapp-tooltip" aria-hidden="true">Chat with Surya</span>
    </a>
  );
}
