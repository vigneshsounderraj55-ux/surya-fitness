export default function Placeholder({ label, className = "", ...rest }) {
  /* Replace with <img src="/images/..." alt="..." loading="lazy"> or <video> when you have real media */
  return <div className={"ph " + className} {...rest}><span>{label}</span></div>;
}
