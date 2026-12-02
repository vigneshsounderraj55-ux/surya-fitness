import { useEffect, useRef, useState } from "react";
import { stages } from "../data";

function JourneyPhoto({ stage, lightbox = false }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <img
      className={lightbox ? "journey-lightbox-photo" : `journey-photo${loaded ? " is-loaded" : ""}`}
      src={stage.image}
      alt={stage.alt}
      style={{ objectFit: stage.fit, objectPosition: stage.position }}
      loading={lightbox ? "eager" : "lazy"}
      decoding="async"
      onLoad={() => setLoaded(true)}
    />
  );
}

export default function Carousel() {
  const [activeIndex, setActiveIndex] = useState(null);
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const openerRef = useRef(null);
  const activeStage = activeIndex === null ? null : stages[activeIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (activeIndex !== null && !dialog.open) dialog.showModal();
    if (activeIndex === null && dialog.open) dialog.close();
    if (activeIndex !== null) closeRef.current?.focus();
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) {
      openerRef.current?.focus();
      return undefined;
    }

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setActiveIndex(null);
        openerRef.current?.focus();
        return;
      }
      if (event.key === "ArrowLeft") {
        setActiveIndex((index) => (index + stages.length - 1) % stages.length);
      }
      if (event.key === "ArrowRight") {
        setActiveIndex((index) => (index + 1) % stages.length);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [activeIndex]);

  const closeLightbox = () => {
    setActiveIndex(null);
    openerRef.current?.focus();
  };

  return (
    <>
      <div className="journey-grid wrap" aria-label="Six stages of Surya's fitness journey">
        {stages.map((stage, index) => (
          <article className="journey-card rv" key={stage.image}>
            <div className="journey-card-heading">
              <span className="journey-stage-number">{stage.number}</span>
              <div className="journey-stage-copy">
                <span className="journey-stage-label">{stage.label}</span>
                <h3>{stage.title}</h3>
              </div>
            </div>
            <button
              className="journey-image-button"
              type="button"
              aria-label={`View ${stage.label} photograph`}
              aria-haspopup="dialog"
              onClick={(event) => {
                openerRef.current = event.currentTarget;
                setActiveIndex(index);
              }}
            >
              <JourneyPhoto stage={stage} />
            </button>
            <p className="journey-description">{stage.description}</p>
          </article>
        ))}
      </div>

      <dialog
        className="journey-lightbox"
        ref={dialogRef}
        aria-labelledby="journey-lightbox-title"
        onCancel={(event) => {
          event.preventDefault();
          closeLightbox();
        }}
        onClose={() => setActiveIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeLightbox();
        }}
      >
        {activeStage && (
          <>
            <div className="journey-lightbox-toolbar">
              <h2 id="journey-lightbox-title">{activeStage.label}</h2>
              <button ref={closeRef} type="button" className="journey-lightbox-close" onClick={closeLightbox} aria-label="Close photograph">×</button>
            </div>
            <div className="journey-lightbox-stage">
              <button type="button" className="journey-lightbox-nav" onClick={() => setActiveIndex((index) => (index + stages.length - 1) % stages.length)} aria-label="Previous stage">←</button>
              <JourneyPhoto stage={activeStage} lightbox />
              <button type="button" className="journey-lightbox-nav" onClick={() => setActiveIndex((index) => (index + 1) % stages.length)} aria-label="Next stage">→</button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
