import { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

const DarkModeToggle = () => {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    return saved === null ? window.matchMedia("(prefers-color-scheme: dark)").matches : saved === "true";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("darkMode", String(darkMode));
  }, [darkMode]);

  return (
    <button type="button" className="icon-button" aria-label="Dark mode" aria-pressed={darkMode}
      onClick={() => setDarkMode(!darkMode)}>
      {darkMode ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
    </button>
  );
};

export default DarkModeToggle;
