"use client";

import { useState } from "react";

const projects = [
  {
    name: "Personal Portfolio",
    category: "Web Development",
    description: "A modern and responsive personal portfolio website."
  },
  {
    name: "Noorify",
    category: "Brand & Business",
    description: "Building a premium fragrance brand and digital identity."
  },
  {
    name: "Academic Projects",
    category: "Development",
    description: "Programming and computer science academic projects."
  }
];

export default function Home() {
  const [menu, setMenu] = useState(false);

  return (
    <main>
      <nav>
        <a className="logo" href="#">MK<span>.</span></a>
        <button onClick={() => setMenu(!menu)}>
          ☰
        </button>
        <div className={menu ? "links open" : "links"}>
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero">
        <p className="tag">WELCOME TO MY PORTFOLIO</p>
        <p>Hello, I'm</p>
        <h1>Md Mamun<br/><span>Khan.</span></h1>
        <h3>Computer Science Student & Aspiring Developer</h3>
        <p className="intro">
          I love technology, creativity and building
          meaningful digital experiences.
        </p>
        <a className="btn" href="#projects">Explore My Work ↗</a>
      </section>

      <section id="about">
        <small>01 / ABOUT ME</small>
        <h2>Curiosity drives <em>everything.</em></h2>
        <p>
          I am Md Mamun Khan, a Computer Science and
          Engineering student passionate about technology,
          design and problem solving.
        </p>
      </section>

      <section id="education">
        <small>02 / EDUCATION</small>
        <h2>My <em>Journey</em></h2>
        <div className="item">
          <h3>BSc in Computer Science & Engineering</h3>
          <p>Uttara University · Currently Studying</p>
        </div>
        <div className="item">
          <h3>Diploma in Computer Science</h3>
          <p>BGIFT Institute · CGPA 4.40</p>
        </div>
      </section>

      <section id="skills">
        <small>03 / MY SKILLS</small>
        <h2>Tools & <em>Expertise</em></h2>
        <div className="skills">
          {["HTML", "CSS", "JavaScript", "C Programming",
            "Graphic Design", "Git & GitHub",
            "Communication", "Problem Solving"].map(skill =>
            <span key={skill}>{skill}</span>
          )}
        </div>
      </section>

      <section id="projects">
        <small>04 / SELECTED WORK</small>
        <h2>My <em>Projects</em></h2>
        <div className="projects">
          {projects.map(project => (
            <article className="item" key={project.name}>
              <small>{project.category}</small>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="contact">
        <small>05 / CONTACT</small>
        <h2>Let's <em>Connect.</em></h2>
        <p>Have an opportunity or an interesting idea?</p>
        <a className="btn" href="mailto:hello@example.com">
          Contact Me ↗
        </a>
      </section>

      <footer>
        <a className="logo" href="#">MK<span>.</span></a>
        <p>© 2026 Md Mamun Khan. All rights reserved.</p>
        <a href="https://github.com/mamunxyzp-oss">
          GitHub ↗
        </a>
      </footer>
    </main>
  );
}
