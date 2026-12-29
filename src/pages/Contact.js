import React, { useEffect, useState } from "react";
import Lottie from "lottie-react";
import ani from "../animations/animation2.json";
import linkedin from "../assets/contact.webp";
import github from "../assets/contact2.webp";
import devpost from "../assets/contact3.webp";
import resume from "../documents/Sourav Minhas Resume.pdf";
import "./contact.css";

const email = "souravsminhas@gmail.com";
const profiles = [
  ["LinkedIn", "https://www.linkedin.com/in/souravminhas/", linkedin],
  ["GitHub", "https://github.com/Sourav202", github],
  ["Devpost", "https://devpost.com/souravminhas202", devpost],
];

export default function Contact() {
  const [showOptions, setShowOptions] = useState(false);
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(""), 3500);
    return () => clearTimeout(timer);
  }, [status]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied!");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(document.getElementById("email-address"));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      let copied = false;
      try {
        copied = document.execCommand("copy");
      } catch {}
      if (copied) selection.removeAllRanges();
      setStatus(copied ? "Copied!" : "Address selected. Use Copy to save it.");
    }
  }

  return (
    <div className="contact-page">
      <h2 className="contact-heading chapter">
        <small>05</small>Contact
      </h2>
      <div className="contact-container">
        <div className="reach">
          <div id="email-address">{email}</div>
          <div className="email-actions">
            <button
              type="button"
              className="compose"
              aria-controls="email-options"
              aria-expanded={showOptions}
              onClick={() => setShowOptions(!showOptions)}
            >
              Email me <span aria-hidden="true">{showOptions ? "⌃" : "⌄"}</span>
            </button>
            <button type="button" onClick={copyEmail}>
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <rect x="8" y="8" width="13" height="13" rx="2" />
                <path d="M16 5V3H3v13h2" />
              </svg>
              Copy email
            </button>
          </div>
          <div id="email-options" hidden={!showOptions}>
            <a
              href={
                "https://mail.google.com/mail/?view=cm&fs=1&to=" +
                encodeURIComponent(email)
              }
              target="_blank"
              rel="noopener noreferrer"
            >
              Gmail ↗
            </a>
            <a
              href={
                "https://outlook.live.com/mail/0/deeplink/compose?to=" +
                encodeURIComponent(email)
              }
              target="_blank"
              rel="noopener noreferrer"
            >
              Outlook ↗
            </a>
            <a href={"mailto:" + email}>Default mail app ↗</a>
          </div>
          <div className="copy-status" role="status">
            {status}
          </div>
          <div className="profiles">
            {profiles.map(([name, url, icon]) => (
              <a
                href={url}
                key={name}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={icon} loading="lazy" alt="" width="24" height="24" />
                {name}
              </a>
            ))}
          </div>
          <a
            className="resume-link"
            href={resume}
            download="Sourav Minhas Resume.pdf"
          >
            Download Resume <span>PDF ↓</span>
          </a>
        </div>
        <div className="contact-animation" aria-hidden="true">
          <Lottie
            animationData={ani}
            autoplay={!matchMedia("(prefers-reduced-motion: reduce)").matches}
          />
        </div>
      </div>
    </div>
  );
}
