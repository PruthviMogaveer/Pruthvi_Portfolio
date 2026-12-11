import { useEffect, useLayoutEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import {
  About, Contact, Education, Experience, Footer, Header, Hero, Portfolio, Skills,
} from "./components";
import PWAPrompt from "./components/PWAPrompt";
import OfflineNotification from "./components/OfflineNotification";

function App() {
  const [showOpening] = useState(() => !window.location.hash || window.location.hash === "#home");

  useLayoutEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1));
    section?.scrollIntoView({ behavior: "instant" });
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (isIntersecting) {
          target.setAttribute("data-revealed", "");
          observer.unobserve(target);
        }
      }
    }, { rootMargin: "0px 0px -42px" });

    document.querySelectorAll("main [data-reveal]").forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main-content">Skip to content</a>
      {showOpening && (
        <div className="site-intro" aria-hidden="true">
          <div className="intro-mark">
            <span>PM</span>
            <div className="intro-meter" />
          </div>
        </div>
      )}
      <Header />
      <PWAPrompt />
      <OfflineNotification />
      <main id="main-content" tabIndex={-1} data-opening={showOpening || undefined}>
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
