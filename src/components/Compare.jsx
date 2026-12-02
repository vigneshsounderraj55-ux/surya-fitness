import { useState } from "react";
export default function Compare({ number, name, title, description, before, after }) {
  const [p, setP] = useState(50);
  const [loaded, setLoaded] = useState({ before: false, after: false });
  return (
    <article className="transformation-card" aria-label={`Client ${number}: ${name}`}>
      <header className="transformation-card-heading">
        <span className="transformation-number">{number}</span>
        <h3>{name}</h3>
      </header>
      <div className="transformation-card-copy">
        <p className="transformation-title">{title}</p>
        <p className="transformation-description">{description}</p>
      </div>
      <div className="cmp" style={{ "--p": `${p}%` }}>
        <img className={`cmp-img cmp-after${loaded.after ? " is-loaded" : ""}`} src={after} alt={`${name} after`} loading="lazy" decoding="async" draggable="false" onLoad={() => setLoaded((images) => ({ ...images, after: true }))} />
        <img className={`cmp-img cmp-before${loaded.before ? " is-loaded" : ""}`} src={before} alt={`${name} before`} loading="lazy" decoding="async" draggable="false" onLoad={() => setLoaded((images) => ({ ...images, before: true }))} />
        <span className="lbl" style={{ left: 14 }}>BEFORE</span><span className="lbl" style={{ right: 14 }}>AFTER</span>
        <div className="bar" />
        <input
          type="range"
          min="0"
          max="100"
          value={p}
          onChange={(e) => setP(e.target.valueAsNumber)}
          aria-label={`Before and after comparison for ${name}`}
          aria-valuetext={`${p}% before image visible`}
        />
      </div>
    </article>
  );
}
