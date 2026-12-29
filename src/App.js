import React, { useState, useEffect } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import PreLoader from "./components/PreLoader";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Experience from "./pages/Experience";
import About from "./pages/About";
import Contact from "./pages/Contact";
import "./layout.css";
import "./motion.css";

const pages = {
  home: Home,
  experience: Experience,
  projects: Projects,
  about: About,
  contact: Contact,
};
const motion = matchMedia("(prefers-reduced-motion: reduce)");
let activeTransition;
function navigate(id) {
  const target = document.getElementById(id);
  const root = document.documentElement;
  const distance =
    target.getBoundingClientRect().top -
    document.querySelector(".white-rectangle").offsetHeight;
  const jump = () => {
    if (location.hash !== "#" + id) history.pushState(null, "", "#" + id);
    target.scrollIntoView({ behavior: "instant", block: "start" });
    target.focus({ preventScroll: true });
  };
  if (motion.matches || Math.abs(distance) < 2) {
    jump();
    return;
  }
  if (!document.startViewTransition) {
    jump();
    target.animate([{ opacity: 0.42 }, { opacity: 1 }], {
      duration: 320,
      easing: "ease-out",
    });
    return;
  }
  activeTransition?.skipTransition();
  root.dataset.navigation = distance > 0 ? "forward" : "back";
  const transition = document.startViewTransition(jump);
  activeTransition = transition;
  transition.finished.finally(() => {
    if (activeTransition === transition) {
      delete root.dataset.navigation;
      activeTransition = null;
    }
  });
}
export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.theme === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  });
  const [active, setActive] = useState("home");
  useEffect(() => {
    try {
      localStorage.theme = theme;
    } catch {}
  }, [theme]);
  useEffect(() => {
    const sections = [...document.querySelectorAll("main>section")];
    const header = document.querySelector(".white-rectangle");
    function update() {
      const line = header.offsetHeight + 60;
      const last =
        window.scrollY + innerHeight >=
        document.documentElement.scrollHeight - 2;
      setActive(
        last
          ? "contact"
          : sections.filter((s) => s.getBoundingClientRect().top <= line).pop()
              ?.id || "home",
      );
    }
    function resize() {
      document.documentElement.style.setProperty(
        "--navbar-height",
        header.offsetHeight + "px",
      );
      update();
    }
    const observer = new ResizeObserver(resize);
    observer.observe(header);
    let previousY = window.scrollY;
    let scrollingUp = false;
    const reveal = new IntersectionObserver(
      (entries) => {
        const y = window.scrollY;
        if (y !== previousY) scrollingUp = y < previousY;
        previousY = y;
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) {
            target.classList.remove("arrive");
            return;
          }
          if (motion.matches) return;
          target.classList.toggle("from-above", scrollingUp);
          target.classList.add("arrive");
        });
      },
      { rootMargin: "0px 0px -3% 0px" },
    );
    document
      .querySelectorAll(
        ".chapter,.project-card,.timeline-item,.about-section,.contact-container",
      )
      .forEach((el) => reveal.observe(el));
    resize();
    sections
      .find((s) => "#" + s.id === location.hash)
      ?.scrollIntoView({ behavior: "instant" });
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      observer.disconnect();
      reveal.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return (
    <div className={"container container-" + theme}>
      <PreLoader />

      <Navbar
        theme={theme}
        setTheme={setTheme}
        currentSection={active}
        setCurrentSection={navigate}
      />
      <main>
        {Object.entries(pages).map(([id, Page]) => (
          <section tabIndex={-1} id={id} key={id}>
            <Page theme={theme} setCurrentSection={navigate} />
          </section>
        ))}
      </main>
    </div>
  );
}
