import { useEffect, useLayoutEffect, useRef } from "react";
import { MotionConfig } from "framer-motion";
import {
  About, Contact, Education, Experience, Footer, Header, Hero, Portfolio, Skills,
} from "./components";
import PWAPrompt from "./components/PWAPrompt";
import OfflineNotification from "./components/OfflineNotification";

function App() {
  const main = useRef(null);

  useLayoutEffect(() => {
    const opening = document.getElementById("site-intro")?.getAnimations?.()[0];
    if (opening?.effect) {
      const { delay } = opening.effect.getTiming();
      const remaining = Math.max(0, delay - (opening.currentTime ?? 0));
      main.current?.style.setProperty("--opening-delay", `${remaining}ms`);
    }

    const section = document.getElementById(window.location.hash.slice(1));
    section?.scrollIntoView({ behavior: "instant" });
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const revealInset = 112;
    // Use separate entry and exit boundaries so a partly visible card keeps its place.
    const entryObserver = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (isIntersecting && target.hasAttribute("data-reveal-pending")) {
          target.removeAttribute("data-reveal-pending");
          target.setAttribute("data-revealed", "");
        }
      }
    }, { rootMargin: `-${revealInset}px 0px -${revealInset}px` });

    const exitObserver = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) {
          target.removeAttribute("data-revealed");
          target.setAttribute("data-reveal-pending", "");
        }
      }
    });

    main.current?.querySelectorAll("[data-reveal]").forEach((target) => {
      const { top, bottom } = target.getBoundingClientRect();
      target.toggleAttribute("data-reveal-pending", bottom <= 0 || top >= window.innerHeight - revealInset);
      entryObserver.observe(target);
      exitObserver.observe(target);
    });
    return () => {
      entryObserver.disconnect();
      exitObserver.disconnect();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a
        className="skip-link"
        href="#main-content"
        onFocus={() => {
          document.getElementById("site-intro")?.setAttribute("data-dismissed", "");
          main.current?.style.setProperty("--opening-delay", "0ms");
        }}
      >
        Skip to content
      </a>
      <Header />
      <PWAPrompt />
      <OfflineNotification />
      <main id="main-content" ref={main} tabIndex={-1}>
        <section id="home" tabIndex={-1} aria-labelledby="hero-name"><Hero /></section>
        <section id="portfolio" className="site-section" tabIndex={-1} aria-labelledby="work-title"><Portfolio /></section>
        <section id="experience" className="site-section" tabIndex={-1} aria-labelledby="experience-title"><Experience /></section>
        <section id="about" className="site-section" tabIndex={-1}><About /></section>
        <section id="skills" className="site-section"><Skills /></section>
        <section id="education" className="site-section"><Education /></section>
        <section id="contact-me" className="site-section" tabIndex={-1}><Contact /></section>
      </main>
      <div id="footer"><Footer /></div>
    </MotionConfig>
  );
}

export default App;
