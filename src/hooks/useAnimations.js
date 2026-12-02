import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export default function useAnimations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add({
      isMobile: "(max-width: 600px)",
      isDesktop: "(min-width: 601px)",
      reduceMotion: "(prefers-reduced-motion: reduce)",
    }, ({ conditions }) => {
      const { isMobile, reduceMotion } = conditions;
      const counters = document.querySelectorAll("[data-n]");
      const revealElements = Array.from(document.querySelectorAll(".rv"));
      let revealObserver = null;
      let fallbackTimer = 0;

      const revealAll = () => {
        window.clearTimeout(fallbackTimer);
        revealElements.forEach((element) => {
          element.classList.remove("rv-pending");
          element.classList.add("rv-revealed");
        });
        revealObserver?.disconnect();
      };

      const cleanup = () => {
        window.clearTimeout(fallbackTimer);
        revealObserver?.disconnect();
        revealElements.forEach((element) => {
          element.classList.remove("rv-pending", "rv-revealed");
        });
      };

      if (reduceMotion) {
        revealAll();
        counters.forEach((el) => (el.textContent = el.dataset.n + el.dataset.s));
        return cleanup;
      }

      if (typeof IntersectionObserver === "undefined") {
        revealAll();
      } else {
        try {
          revealObserver = new IntersectionObserver((entries, observer) => {
            try {
              entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.remove("rv-pending");
                entry.target.classList.add("rv-revealed");
                observer.unobserve(entry.target);
              });
            } catch (error) {
              revealAll();
              console.error("Section reveal failed; showing all content.", error);
            }
          }, {
            threshold: 0,
            rootMargin: isMobile ? "0px 0px -4% 0px" : "0px 0px -12% 0px",
          });
          revealElements.forEach((element) => {
            element.classList.add("rv-pending");
            revealObserver.observe(element);
          });
          fallbackTimer = window.setTimeout(revealAll, 4000);
        } catch (error) {
          revealAll();
          console.error("Section reveal setup failed; showing all content.", error);
        }
      }

      if (!isMobile) {
        try {
          gsap.fromTo(".hero-title", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.3, ease: "power3.inOut" });
          gsap.from(".hero-kicker, .hero-copy, .hero-actions, .hero-index", { opacity: 0, y: 24, stagger: 0.12, delay: 0.25, duration: 0.8, ease: "power3.out" });
          gsap.fromTo(".hero-portrait", { autoAlpha: 0, scale: 0.9, y: 28 }, {
            autoAlpha: 1,
            scale: 1,
            y: 0,
            delay: 0.2,
            duration: 1.15,
            ease: "power3.out",
          });
          gsap.to(".hero-portrait", { y: -9, delay: 1.55, repeat: -1, yoyo: true, duration: 3.2, ease: "sine.inOut" });
          gsap.to(".hero-photo", { y: 16, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
          gsap.utils.toArray(".par").forEach((el) => gsap.fromTo(el, { y: -Number(el.dataset.y) }, { y: Number(el.dataset.y), ease: "none", scrollTrigger: { trigger: el, scrub: true } }));
          counters.forEach((el) => {
            const value = { v: 0 };
            gsap.to(value, {
              v: Number(el.dataset.n),
              duration: 2,
              scrollTrigger: { trigger: el, start: "top 90%" },
              onUpdate: () => (el.textContent = Math.round(value.v) + el.dataset.s),
            });
          });
        } catch (error) {
          revealAll();
          [".hero-title", ".hero-kicker", ".hero-copy", ".hero-actions", ".hero-index", ".hero-portrait", ".hero-photo"].forEach((selector) => {
            document.querySelectorAll(selector).forEach((element) => {
              ["clip-path", "opacity", "transform", "visibility"].forEach((property) => {
                element.style.removeProperty(property);
              });
            });
          });
          console.error("Hero animation setup failed; using static content.", error);
        }
      } else {
        counters.forEach((el) => (el.textContent = el.dataset.n + el.dataset.s));
      }
      return cleanup;
    });
    return () => media.revert();
  }, []);
}
