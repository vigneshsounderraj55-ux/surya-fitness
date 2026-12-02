import { useLayoutEffect, useState } from "react";
import useAnimations from "./hooks/useAnimations";
import Nav from "./components/Nav";
import TrainerVideo from "./components/TrainerVideo";
import Icon from "./components/Icon";
import Compare from "./components/Compare";
import FlipCard from "./components/FlipCard";
import Carousel from "./components/Carousel";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import WhatsAppButton from "./components/WhatsAppButton";
import { services, timeline, flips, faqs, transformations } from "./data";

function ServiceImage({ src, alt }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="service-image-frame">
      <img
        className={`service-image${loaded ? " is-loaded" : ""}`}
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => (
    localStorage.getItem("surya-theme") === "dark" ? "dark" : "light"
  ));
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("surya-theme", theme);
  }, [theme]);
  useAnimations();
  return (<>
    <Nav theme={theme} onToggleTheme={() => setTheme((current) => current === "light" ? "dark" : "light")} />
    <header id="home" className="hero">
      <div className="hero-inner">
        <p className="hero-kicker">PERSONAL FITNESS COACHING</p>
        <div className="hero-title" aria-hidden="true">SURYA</div>
        <div className="hero-portrait">
          <img
            className="hero-photo"
            src="/images/trainer.png"
            alt="Surya holding a back double-biceps pose"
          />
        </div>
        <div className="hero-copy">
          <h1>BUILD YOUR STRONGEST SELF.</h1>
          <p>Transform your body, build strength and develop a healthier lifestyle through personalised fitness coaching.</p>
        </div>
        <div className="hero-actions">
          <a className="btn" href="#contact">BOOK YOUR CONSULTATION</a>
          <a className="btn ghost" href="#services">EXPLORE MY TRAINING</a>
        </div>
        <span className="hero-index" aria-hidden="true">STRENGTH · CONFIDENCE · CONSISTENCY</span>
      </div>
    </header>

    <section id="about" className="white"><div className="wrap grid2">
      <TrainerVideo className="par rv" data-y="-30" />
      <div className="rv"><span className="eyebrow">About the trainer</span><h2>Training that fits real life.</h2>
        <p>Hi, I’m your coach. <i>(Replace this introduction with your own story, certifications and years of experience.)</i></p>
        <p><b style={{ color: "var(--tx)" }}>Philosophy:</b> Strength is built through consistency, not extremes. Every programme starts with you: your level, schedule and limits.</p>
        <p><b style={{ color: "var(--tx)" }}>Approach:</b> Assess, plan, coach, measure, adjust. Personalisation matters because two people with the same goal rarely share the same starting point, time or recovery.</p>
        <a className="btn" href="#contact">Book a Consultation</a></div>
    </div></section>

    <section id="results"><div className="wrap"><span className="eyebrow">Client transformations</span><h2 className="rv">Before. After. Your story.</h2>
      <p className="rv">Drag each comparison to view the before and after photographs.</p>
      <div className="cards3 transformation-grid">{transformations.map((client) => (
        <div className="rv" key={client.number}><Compare {...client} /></div>
      ))}</div></div></section>

    <section id="journey" className="journey-section">
      <div className="wrap">
        <span className="eyebrow">Personal story</span>
        <h2 className="rv">MY FITNESS JOURNEY</h2>
        <p className="journey-subtitle rv">Every stage tells a story. Six stages, countless hours of discipline, and one commitment to becoming stronger.</p>
      </div>
      <Carousel />
    </section>

    <section id="training"><div className="wrap"><span className="eyebrow">Personal training explained</span><h2 className="rv">What is personal training?</h2>
      <p className="rv" style={{ maxWidth: 760, fontSize: "1.1rem" }}>Personal training is one-to-one fitness coaching where a qualified trainer creates a workout programme based on your fitness level, goals, schedule and abilities. Here is what you receive, in the order it happens:</p>
      <div className="tl">{timeline.map(([t, d]) => <div className="rv" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div></div></section>

    <section id="services" className="white"><div className="wrap"><span className="eyebrow">Services</span><h2 className="rv">Coaching for every goal.</h2>
      <div className="cards3" style={{ marginTop: 36 }}>{services.map(([ic, t, d, li, image, alt]) => (
        <article className="card rv" key={t}><ServiceImage src={image} alt={alt} /><div className="in"><Icon name={ic} /><h3>{t}</h3><p>{d}</p><ul>{li.map((x) => <li key={x}>{x}</li>)}</ul><a className="more" href="#contact">Enquire →</a></div></article>))}</div></div></section>

    <section className="white"><div className="wrap"><span className="eyebrow">Who is this for?</span><h2 className="rv">Find yourself here.</h2><p>Hover, tap or press Enter to flip a card.</p>
      <div className="flipgrid">{flips.map(([t, s, x]) => <FlipCard key={t} title={t} sub={s} text={x} />)}</div></div></section>

    <section><Testimonials /></section>

    <section id="faq" className="white"><div className="wrap" style={{ maxWidth: 820 }}><span className="eyebrow">FAQ</span><h2>Questions, answered.</h2>
      {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>

    <section id="contact"><Contact /></section>

    <section className="final"><div className="wrap rv"><h2>Stop Guessing. Start Training With a Plan.</h2><p style={{ fontSize: "1.15rem", color: "var(--tx)" }}>Your fitness journey deserves a plan designed around your goals, lifestyle and abilities.</p><a className="btn" href="#contact">BOOK YOUR CONSULTATION</a></div></section>
    <footer>© {new Date().getFullYear()} Surya.Fit. Replace with your own details. *Sample figures.</footer>
    <WhatsAppButton />
  </>);
}
