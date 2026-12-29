import React from "react";
import "./about.css";
import hobbiesImg from "../assets/hiking.webp";
import journeyImg from "../assets/logo-carleton.webp";

const About = React.forwardRef((props, ref) => {
  return (
    <div>
      <div className="about-header" ref={ref}>
        <div className="about-container">
          <h2 className="about-heading chapter">
            <small>04</small>About
          </h2>
          <section className="about-section">
            <div className="section-image">
              <img
                loading="lazy"
                width="1200"
                height="587"
                src={journeyImg}
                alt="Academic Journey"
              />
            </div>
            <div className="section-content">
              <h2>Academic Journey</h2>
              <p>
                I am in my fourth year of Honours Computer Science at{" "}
                <a
                  href="https://carleton.ca/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Carleton University
                </a>
                . I am specializing in AI and machine learning and picked up a
                minor in mathematics along the way as well.
              </p>
              <p>
                I got into coding through{" "}
                <a
                  href="https://www.vexrobotics.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  VEX Robotics
                </a>
                . My team, 99000X, won the Design and Build Awards.
              </p>
            </div>
          </section>

          {/* Hobbies and Interests Section */}
          <section className="about-section">
            <div className="section-image">
              <img
                loading="lazy"
                width="1536"
                height="2048"
                className="hiking-photo"
                src={hobbiesImg}
                alt="Two hikers looking out over the forest from a rocky overlook"
              />
            </div>
            <div className="section-content">
              <h2>Hobbies and Interests</h2>
              <p>
                Outside of class, I play sports, work out regularly at the gym,
                and enjoy playing card games and video games. If you play JRPGs, you might be able to tell what my theme is based on 🃏
              </p>
              <p>
                I also enjoy filming, editing, and entering video contests. It
                all ties in nicely with my love of getting out of the house and
                spending time with friends and family 📸 ⛰️
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
});

export default About;
