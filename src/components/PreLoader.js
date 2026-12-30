import React, { useEffect, useState } from "react";
import "./preloader.css";

const Preloader = () => {
  const [isVisible, setVisible] = useState(
    () =>
      !location.hash && !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    if (!isVisible) return;
    const timer = setTimeout(() => setVisible(false), 2500);
    function skip() {
      setVisible(false);
    }
    window.addEventListener("keydown", skip);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", skip);
    };
  }, [isVisible]);
  return (
    <>
      {isVisible && (
        <div
          className="preloader"
          onClick={() => setVisible(false)}
          aria-hidden="true"
        >
          
          <div className="texts-container">
            <span>Welcome</span>
            <span>to Sourav's</span>
            <span>Portfolio</span>
          </div>
        </div>
      )}
    </>
  );
};

export default Preloader;
