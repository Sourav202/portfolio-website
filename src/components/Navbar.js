import TorontoSky from "./TorontoSky";
import { flushSync } from "react-dom";
import devIcon from "../../public/android-chrome-192x192.png";
const items = ["home", "experience", "projects", "about", "contact"];
import React, { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import Lottie from "lottie-react";
import ani from "../animations/animationMode.json";
import "./navbar.css";
import "./navbarMobile.css";

function activate(e) {
  if (["Enter", " "].includes(e.key)) {
    e.preventDefault();
    e.currentTarget.click();
  }
}
const Navbar = ({ theme, setTheme, currentSection, setCurrentSection }) => {
  const lottieRef = useRef();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1024);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobileView = window.innerWidth <= 1024;
      setIsMobile(mobileView);

      if (!mobileView) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (lottieRef.current) {
      const segments = theme === "light" ? [20, 0] : [0, 20];
      lottieRef.current.playSegments(segments, true);
    }
  }, [theme]);

  const toggle_mode = (event) => {
    const next = theme === "light" ? "dark" : "light";
    if (
      !document.startViewTransition ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setTheme(next);
      return;
    }
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = bounds.left + bounds.width / 2,
      y = bounds.top + bounds.height / 2;
    const radius = Math.hypot(
      Math.max(x, innerWidth - x),
      Math.max(y, innerHeight - y),
    );
    const root = document.documentElement;
    delete root.dataset.navigation;
    root.style.setProperty("--theme-origin", x + "px " + y + "px");
    root.style.setProperty("--theme-radius", Math.ceil(radius) + "px");
    document.startViewTransition(() => flushSync(() => setTheme(next)));
  };
  useEffect(() => {
    if (!isMenuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isMenuOpen]);
  const handleButtonClick = (section) => {
    setCurrentSection(section);
    setIsMenuOpen(false);
  };

  useEffect(() => {
    function escape(e) {
      if (e.key === "Escape") setIsMenuOpen(false);
    }
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, []);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleTextClick = () => {
    const textElement = document.querySelector(".navbar span");
    if (textElement) {
      textElement.classList.add("hop");
      setTimeout(() => textElement.classList.remove("hop"), 500);
    }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    confetti({
      zIndex: 1200,
      particleCount: 150,
      angle: 300,
      spread: 90,
      origin: { x: 0.1, y: 0.1 },
      gravity: 0.5,
      scalar: 1.2,
      colors: ["#ff0", "#f00", "#0f0", "#00f"],
      shapes: ["circle", "square"],
    });
  };

  return (
    <div className="white-rectangle">
      <div
        id="navbar"
        className={`navbar container-${theme} ${isMobile ? "mobile" : ""}`}
      >
        <span
          role="button"
          tabIndex={0}
          onKeyDown={activate}
          onClick={handleTextClick}
          style={{ cursor: "pointer" }}
        >
          <img className="dev-icon" src={devIcon} alt="" /> Sourav Minhas
        </span>
        {isMobile ? (
          <>
            <button
              className={`hamburger ${isMenuOpen ? "is-active" : ""}`}
              aria-label="Menu"
              aria-expanded={isMenuOpen}
              onClick={toggleMenu}
            >
              <span className="bar"></span>
            </button>

            <nav
              aria-label="Sections"
              inert={isMenuOpen ? undefined : ""}
              className={`mobile-nav ${isMenuOpen ? "is-active" : ""}`}
            >
              <TorontoSky night={theme === "dark"} />
              {items.map((id, i) => (
                <button
                  key={id}
                  aria-current={currentSection === id ? "location" : undefined}
                  onClick={() => handleButtonClick(id)}
                >
                  <small>0{i + 1}</small> {id}
                </button>
              ))}
            </nav>
          </>
        ) : (
          <nav className="tabs" aria-label="Sections">
            {items.map((id, i) => (
              <button
                key={id}
                className={currentSection === id ? "active" : ""}
                aria-current={currentSection === id ? "location" : undefined}
                onClick={() => handleButtonClick(id)}
              >
                <small>0{i + 1}</small> {id}
              </button>
            ))}
          </nav>
        )}
        <div
          role="button"
          tabIndex={0}
          onKeyDown={activate}
          aria-label="Toggle colour theme"
          className="toggle-icon"
          onClick={toggle_mode}
          style={{ cursor: "pointer" }}
        >
          <Lottie
            lottieRef={lottieRef}
            animationData={ani}
            loop={false}
            autoplay={false}
            style={{ height: "100%", width: "100%" }}
          />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
