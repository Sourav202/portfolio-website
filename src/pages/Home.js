import devIcon from "../../public/android-chrome-192x192.png";
import React, { useEffect, useState, forwardRef } from "react";
import "./home.css";
import pic from "../assets/profile.webp";

const phrases = [
  "ML Engineer.",
  "Software Developer.",
  "Game Developer.",
  "Web Developer.",
];

const Home = forwardRef(({ setCurrentSection, theme }, ref) => {
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const phrase = phrases[index];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const text = reduced ? phrases[0] : phrase.slice(0, count);
  useEffect(() => {
    if (reduced) return;
    const full = count === phrase.length;
    const timer = setTimeout(
      () => {
        if (full && !deleting) setDeleting(true);
        else if (deleting && count === 0) {
          setIndex((i) => (i + 1) % phrases.length);
          setDeleting(false);
        } else setCount(count + (deleting ? -1 : 1));
      },
      full && !deleting ? 1500 : deleting ? 50 : 100,
    );
    return () => clearTimeout(timer);
  }, [count, deleting, phrase]);
  return (
    <div className="home-container" ref={ref}>
      <div className="art">
        <div className="blob-home">
          <svg
            viewBox="0 0 500 500"
            xmlns="http://www.w3.org/2000/svg"
            width="100%"
          >
            <defs>
              <linearGradient
                id="lightGradient"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="rgb(258, 209, 157)" />
                <stop offset="75%" stopColor="rgb(150, 0, 255)" />
              </linearGradient>
              <linearGradient
                id="darkGradient"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="rgb(40, 60, 120)" />
                <stop offset="75%" stopColor="rgb(44, 3, 78)" />
              </linearGradient>
            </defs>
            <path
              fill="url(#darkGradient)"
              style={{
                opacity: theme === "dark" ? 1 : 0,
                transition: "opacity 0.6s ease-in-out",
              }}
              d="M451.5,299Q420,348,383.5,383Q347,418,298.5,441.5Q250,465,198,447.5Q146,430,111,390Q76,350,44.5,300Q13,250,47.5,201.5Q82,153,111.5,107.5Q141,62,195.5,57Q250,52,297,69.5Q344,87,392.5,113.5Q441,140,462,195Q483,250,451.5,299Z"
            ></path>
            <path
              fill="url(#lightGradient)"
              style={{
                opacity: theme === "light" ? 1 : 0,
                transition: "opacity 0.6s ease-in-out",
              }}
              d="M451.5,299Q420,348,383.5,383Q347,418,298.5,441.5Q250,465,198,447.5Q146,430,111,390Q76,350,44.5,300Q13,250,47.5,201.5Q82,153,111.5,107.5Q141,62,195.5,57Q250,52,297,69.5Q344,87,392.5,113.5Q441,140,462,195Q483,250,451.5,299Z"
            ></path>
          </svg>
        </div>
        <div className="orbit" aria-hidden="true" />
        <div className="portrait">
          <img src={pic} alt="Sourav Minhas" className="home-image" />
        </div>
        <span className="home-number" aria-hidden="true">01</span>
      </div>
      <div className="home-text">
        <div className="intro">
          <img className="dev-icon" src={devIcon} alt="" /> Hi, my name is
        </div>
        <h1 className="home-heading">
          <span>Sourav</span> <span>Minhas</span>
        </h1>
        <div className="typing-wrapper">
          <span className="dynamic-text">
            {text}
            <span className="cursor" />
          </span>
        </div>
        <p className="home-description">
          Fourth-year computer science student @ Carleton University, i like to
          code :)
        </p>
        <div className="home-buttons">
          <button
            className="home-button"
            onClick={() => setCurrentSection("projects")}
          >
            Browse projects <span>↗</span>
          </button>
          <button
            className="home-button"
            onClick={() => setCurrentSection("contact")}
          >
            Get in touch <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
});
export default Home;
