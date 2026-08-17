import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const skills = [
  ["Manual Testing", "STLC • Functional • Regression • Smoke • Sanity"],
  ["Automation", "Selenium • TestNG • Cucumber"],
  ["API Testing", "REST API • Postman"],
  ["Database", "Oracle SQL • PostgreSQL • SQL Server"],
  ["Data QA", "ETL • Data Profiling • Hive • Impala"],
  ["Tools", "GitHub • WinSCP • PuTTY • Amazon Workspace"],
];

const futureSkills = ["Playwright", "TypeScript", "Jenkins / CI", "Docker Basics", "AI-assisted Testing"];

function App() {
  const [dark, setDark] = useState(true);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  const closeMenu = () => setMenu(false);

  return (
    <div className="app">
      <nav className="nav">
        <a className="brand" href="#home" onClick={closeMenu}>AR<span>.</span></a>
        <button className="menu-btn" onClick={() => setMenu(!menu)} aria-label="Toggle menu">☰</button>
        <div className={`nav-links ${menu ? "open" : ""}`}>
          {["About", "Experience", "Skills", "Projects", "Education", "Contact"].map((x) =>
            <a key={x} href={`#${x.toLowerCase()}`} onClick={closeMenu}>{x}</a>
          )}
          <a className="nav-cta" href="/resume.pdf">Download Resume</a>
          <button className="theme" onClick={() => setDark(!dark)}>{dark ? "☀" : "☾"}</button>
        </div>
      </nav>

      <main>
        <section id="home" className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse"></span> QA Engineer • Open to Opportunities</div>
            <h1>Building quality<br /><span>one test at a time.</span></h1>
            <p className="lead">
              I'm <strong>A.R. Santhosh</strong>, a detail-oriented QA Engineer focused on software quality,
              data validation, defect analysis, and reliable user experiences.
            </p>
            <div className="hero-actions">
              <a className="btn primary" href="#contact">Let's Connect ↗</a>
              <a className="btn secondary" href="#projects">View Projects</a>
            </div>
            <div className="quick-stats">
              <div><strong>QA</strong><span>Testing</span></div>
              <div><strong>ETL</strong><span>Data Quality</span></div>
              <div><strong>SQL</strong><span>Validation</span></div>
            </div>
          </div>
          <div className="hero-card">
            <div className="orb"></div>
            <div className="profile-monogram">AR</div>
            <div className="floating-card fc-one">✓ Defect Analysis</div>
            <div className="floating-card fc-two">⌁ Data Validation</div>
            <div className="floating-card fc-three">◈ API Testing</div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="section-label">01 / ABOUT</div>
          <div className="two-col">
            <div><h2>Quality is not a phase.<br /><span>It's a mindset.</span></h2></div>
            <div className="section-text">
              <p>Dedicated and detail-oriented QA Engineer with experience in software testing and quality assurance processes. Experienced in testing applications, identifying defects, analyzing test results, and collaborating with cross-functional teams.</p>
              <p>My strengths include structured test design, data validation, defect lifecycle management, SQL validation, and adapting quickly to dynamic project environments.</p>
            </div>
          </div>
        </section>

        <section id="experience" className="section dark-section">
          <div className="section-label">02 / EXPERIENCE</div>
          <div className="experience">
            <div className="timeline-dot"></div>
            <div className="exp-content">
              <div className="exp-top"><span>Nov 2022 — Present</span><span>QA / Data Quality</span></div>
              <h2>Product Quality Assurance Engineer</h2>
              <h3>dataZense — ChainSys Exports Pvt Ltd.</h3>
              <ul>
                <li>Validated data cataloging, metadata management, and advanced search functionality.</li>
                <li>Tested machine-learning metadata crawlers for data lineage and entity relationship mapping.</li>
                <li>Verified GDPR, CCPA, PII masking, scrambling, and security-related requirements.</li>
                <li>Assessed analytics features including charts, reports, and dashboards.</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="section-label">03 / SKILLS</div>
          <h2>Tools I use to <span>find what breaks.</span></h2>
          <div className="skill-grid">
            {skills.map(([title, desc]) => <div className="skill-card" key={title}><div className="skill-index">0{skills.findIndex(s => s[0] === title)+1}</div><h3>{title}</h3><p>{desc}</p></div>)}
          </div>
          <div className="learning">
            <div><span className="mini-label">CURRENT LEARNING PATH</span><h3>Automation-ready QA</h3></div>
            <div className="chips">{futureSkills.map(s => <span key={s}>{s}</span>)}</div>
          </div>
        </section>

        <section id="projects" className="section dark-section">
          <div className="section-label">04 / PROJECTS</div>
          <div className="project-card">
            <div className="project-number">01</div>
            <div>
              <div className="project-type">WEB APPLICATION • JAVA • SPRING BOOT</div>
              <h2>Examination Seating Arrangement System</h2>
              <p>Web application designed to reduce manual work in examination seating. It manages candidate details, examination timings, and hall details, generates seating arrangements, and sends exam information to candidates.</p>
              <div className="project-stack"><span>Java JDK 17</span><span>Spring Boot</span><span>JDBC</span><span>Oracle SQL</span><span>HTML5</span><span>CSS</span><span>JavaScript</span></div>
            </div>
          </div>
          <div className="github-note">More automation projects coming soon — <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub ↗</a></div>
        </section>

        <section id="education" className="section">
          <div className="section-label">05 / EDUCATION</div>
          <div className="edu-grid">
            <div><span>2020</span><h3>B.E. Computer Science & Engineering</h3><p>Muthayammal Engineering College, Namakkal</p></div>
            <div><span>2016</span><h3>Higher Secondary Certificate</h3><p>Bharathi Higher Secondary School, Namakkal</p></div>
            <div><span>2014</span><h3>Secondary School Leaving Certificate</h3><p>Sri Maha Bharathi Higher Secondary School, Namakkal</p></div>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="section-label">06 / CONTACT</div>
          <h2>Let's build better<br /><span>software together.</span></h2>
          <p>I'm open to QA, Manual Testing, Automation Testing, and Data QA opportunities.</p>
          <div className="contact-links">
            <a href="mailto:santhoshcse54@gmail.com">santhoshcse54@gmail.com</a>
            <a href="tel:+918883459673">+91 88834 59673</a>
            <a href="https://www.linkedin.com/in/santhosh-a-r" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>
        </section>
      </main>

      <footer><span>A.R. SANTHOSH</span><span>QA ENGINEER • 2026</span></footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
