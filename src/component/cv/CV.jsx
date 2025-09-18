import React from "react";
import "./cv.css"; // optional external styles

const CV = () => {
  return (
    <section id="cv" className="cv-section">
      <div className="cv-container">
        <h2 className="cv-title">Curriculum Vitae</h2>
        <p className="cv-subtitle">
          Here’s a quick overview of my background and experience.
        </p>

        {/* Personal Info */}
        <div className="cv-block">
          <h3>Personal Information</h3>
          <ul>
            <li><strong>Name:</strong> Keshav Thapa</li>
            <li><strong>Email:</strong> keshavthapa1100@gmail.com</li>
            <li><strong>Phone:</strong> +977-9841871781</li>
            <li><strong>Location:</strong> Kathmandu, Nepal</li>
          </ul>
        </div>

        {/* Education */}
        <div className="cv-block">
          <h3>Education</h3>
          <ul>
            <li>
              <strong>Bachelor of Science in Computer Science</strong> <br />
              Birmingham University, 2024 – ongoing
            </li>
            <li>
                <strong>+2 in Science</strong> <br />
                Manimukunda Secondary School, 2021 – 2023
            </li>
            <li>
              <strong>High School</strong> <br />
              Brighter English Boarding School, 2010 – 2021
            </li>
          </ul>
        </div>

        {/* Experience */}
        <div className="cv-block">
          <h3>Experience</h3>
          <ul>
            <li>
              <strong>Frontend Developer</strong> – Tech Company (2022 – Present) <br />
              ⚡ Worked with React, JavaScript, Django and REST APIs to build modern UIs.
            </li>
            <li>
              <strong>Internship</strong> – Startup (2023 – 2022) <br />
              ⚡ Assisted in developing a portfolio website and optimized performance.
            </li>
          </ul>
        </div>

        {/* Skills */}
        <div className="cv-block">
          <h3>Skills</h3>
          <p>
            React • JavaScript • HTML • CSS • Node.js • Git • Django • Figma
          </p>
        </div>

        {/* Download CV Button */}
        <div className="cv-download">
          <a href="/MyCV.pdf" target="_blank" rel="noopener noreferrer">
            📄 Download Full CV
          </a>
        </div>
      </div>
    </section>
  );
};

export default CV;
