import React, { forwardRef } from "react";
import "./experience.css";
import logoPepperdata from "../assets/logo-pepperdata.webp";
import logoNokia from "../assets/logo-nokia2.webp";
import logoRBC from "../assets/logo-rbc.webp";
import logoAMD from "../assets/logo-amd.webp";

const experienceData = [
  {
    role: "AI Tooling Intern",
    company: "AMD, Markham, Ontario",
    duration: "Sep 2026 – Dec 2026",
    description:
      "Worked across the AI Benchmarking and Remote Management Firmware teams to develop multi-agent workflows, run competitive platform evaluations, support hands-on hardware/HIL validation, and present findings to leadership and clients",
    logo: logoAMD,
  },
  {
    role: "Quality Engineer Intern",
    company: "RBC, Toronto, Ontario",
    duration: "May 2026 – Aug 2026",
    description:
      "Worked on AI-powered engineering and automation tools, using LLMs, MCP integrations, and Playwright's agentic AI to improve internal knowledge access, test generation, regression workflows, and developer productivity",
    logo: logoRBC,
  },
  {
    role: "Automation Engineer Co-op",
    company: "Nokia, Ottawa, Ontario",
    duration: "Jan 2026 – Apr 2026",
    description:
      "Built end-to-end product features for the NEDR platform in Java and Go within the Mobile Infrastructure team. Wrote unit tests, debugged issues, contributed code to production releases, and authored internal and customer documentation",
    logo: logoNokia,
  },
  {
    role: "Software Support Co-op",
    company: "Nokia, Ottawa, Ontario",
    duration: "Sep 2025 – Dec 2025",
    description:
      "Worked on the NSP product within the Network Infrastructure team, investigating and resolving software defects. Used Python along with Kubernetes, OpenStack, Linux, and Postman to reproduce issues, analyze logs, and trace API behaviour",
    logo: logoNokia,
  },
  {
    role: "Software Engineer Intern",
    company: "Pepperdata, Toronto, Ontario",
    duration: "May 2025 - Aug 2025",
    description:
      "Engineered PyTorch training and inference workloads on AWS and GCP using Docker and Kubernetes. Worked with Jenkins and Vertex AI pipelines and created a GPU benchmarking tool to evaluate performance",
    logo: logoPepperdata,
  },
];

const Experience = forwardRef(({ setCurrentSection }, ref) => {
  return (
    <div>
      <div className="experience-header" ref={ref}>
        <div className="experience-container">
          <h2 className="experience-heading chapter">
            <small>02</small>Experience
          </h2>
          <div className="timeline">
            {experienceData.map((item, index) => (
              <div className="timeline-item" key={index}>
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <img
                    loading="lazy"
                    src={item.logo}
                    alt=""
                    className="company-logo"
                    data-brand={item.company.split(",")[0]}
                  />
                  <h2 className="experience-role"><span>{item.role}</span></h2>
                  <h3 className="experience-company"><span>{item.company}</span></h3>
                  <p className="experience-duration"><span>{item.duration}</span></p>
                  <p className="experience-description"><span>{item.description}</span></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
});

export default Experience;
