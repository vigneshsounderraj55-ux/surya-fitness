import { useState } from "react";
import { reviews } from "../data";
export default function Testimonials() {
  const [i, setI] = useState(0);
  const [t, name, goal] = reviews[i];
  return (
    <div className="wrap">
      <span className="eyebrow" style={{ textAlign: "center" }}>Testimonials</span>
      <div className="tm" aria-live="polite" key={i}>
        <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
        <blockquote>“{t}”</blockquote>
        <p style={{ marginTop: 16 }}><b style={{ color: "var(--tx)" }}>{name}</b><br />{goal}</p>
        <span className="tag">SAMPLE CONTENT</span>
      </div>
      <div className="tm" style={{ minHeight: 0 }}><div className="ctl">
        <button aria-label="Previous review" onClick={() => setI((i + reviews.length - 1) % reviews.length)}>←</button>
        <button aria-label="Next review" onClick={() => setI((i + 1) % reviews.length)}>→</button>
      </div></div>
    </div>
  );
}
