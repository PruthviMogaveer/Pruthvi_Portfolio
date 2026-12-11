import { useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import DarkModeToggle from "../DarkModeToggle";
import { navItems } from "../../constant/constant";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const progressBar = useRef(null);
  const { scrollYProgress } = useScroll();
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (progressBar.current) progressBar.current.style.transform = `scaleX(${progress})`;
  });

  return (
    <header
      className="site-header"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="site-shell header-inner">
        <a href="#home" className="site-brand" onClick={() => setMenuOpen(false)}>
          <span aria-hidden="true">PM</span> Pruthvi Mogaveer
        </a>
        <button ref={menuButton} className="icon-button menu-toggle" type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen} aria-controls="site-navigation"
          onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
        <nav id="site-navigation" aria-label="Main navigation" className="site-nav" data-open={menuOpen}>
          {navItems.map(({ id, name }) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{name}</a>
          ))}
        </nav>
        <DarkModeToggle />
      </div>
      <div ref={progressBar} className="reading-progress" aria-hidden="true" />
    </header>
  );
};

export default Header;
