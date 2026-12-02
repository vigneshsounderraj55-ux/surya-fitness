import { useState } from "react";
export default function FlipCard({ title, sub, text }) {
  const [on, setOn] = useState(false);
  return (
    <button className={"flip" + (on ? " on" : "")} aria-label={`${title}: ${text}`} onClick={() => setOn(!on)}>
      <div className="fi">
        <div className="face front"><h3>{title}</h3><small>{sub}</small></div>
        <div className="face back"><p>{text}</p></div>
      </div>
    </button>
  );
}
