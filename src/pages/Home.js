import { email, profiles, resume } from "../contactInfo";
function animateName(event) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const el = event.currentTarget;
  el.style.animation = "none";
  void el.offsetWidth;
  el.style.animation = "var(--motion) .52s ease-in-out";
}
import React, { useEffect, useState, forwardRef } from "react";
import "./home.css";
import pic from "../assets/profile.webp";

const phrases = [
  "ML Engineer.",
  "Software Developer.",
  "Quality Engineer.",
  "Platform Validation Engineer.",
  "Game Developer.",
  "Web Developer.",
];

const Home = forwardRef(({ theme }, ref) => {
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
                <stop offset="34%" stopColor="rgb(258, 209, 157)" />
                <stop offset="100%" stopColor="rgb(150, 0, 255)" />
              </linearGradient>
              <linearGradient
                id="darkGradient"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="34%" stopColor="rgb(40, 60, 120)" />
                <stop offset="100%" stopColor="rgb(44, 3, 78)" />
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
        <span className="home-number" aria-hidden="true">
          01
        </span>
      </div>
      <div className="home-text">
        <div className="intro">Hi, my name is</div>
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
          I am a fourth-year computer science student at Carleton University.
          Maybe you have previously run into me at{" "}
          <strong onPointerEnter={animateName}>AMD</strong>,{" "}
          <strong onPointerEnter={animateName}>RBC</strong>, or{" "}
          <strong onPointerEnter={animateName}>Nokia</strong>. I code for fun :)
        </p>
        <div className="home-buttons profile-buttons">
          {[
            profiles[1],
            profiles[2],
            profiles[0],
            ["Email", "mailto:" + email],
          ].map(([label, url, icon]) => (
            <a
              key={label}
              href={url}
              className="home-button"
              target={icon ? "_blank" : undefined}
              rel={icon ? "noopener noreferrer" : undefined}
            >
              {icon ? (
                <img src={icon} alt="" width="17" height="17" />
              ) : (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M2 4H22V20H2Z M2 5L12 13L22 5" />
                </svg>
              )}
              {label}
            </a>
          ))}
          <a
            className="home-button hero-resume"
            href={resume}
            download="Sourav Minhas Resume.pdf"
          >
            Download Resume
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              aria-hidden="true"
            >
              <path d="M12 3V16M6 10L12 16L18 10M3 16V21H21V16" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
});
export default Home;
