import React from "react";
import "./Projects.css";

import MRS from '../../assets/MRS.jpg'
import DataForge from '../../assets/DataForge.png'
import portfolio from '../../assets/portfolio.jpg'
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import helalth from '../../assets/health1.jpg'

const projects = [
  {
    title: "AI DataForge ",
    image: DataForge,
    category: "Artificial Intelligence",
    description:
      "A Web Application that automates the entire work flow of machine learning from data gathering to Exploration  through visualization and model evaluation",

    tech: ["Python", "FastAPI", "React", "Scikit-learn", "Plotly.js",'Pandas'],

    github: "https://github.com/ram-385/Neurox.git",
    demo: "#",
  },

  {
    title: "Portfolio Website",
    image: portfolio,
    category: "Frontend",

    description:
      "Personal portfolio showcasing projects, skills and achievements with a modern responsive UI.",

    tech: ["React", "CSS", "JavaScript"],

    github: "https://github.com/ram-385/Portfolio.git",
    demo: "https://subtle-monstera-6de826.netlify.app/",
  },

  {
    title: "Movie Recommendation System",
    image: MRS,

    category: "Machine Learning",

    description:
      "A machine learning model that suggests movies when you search for a movie",

    tech: ["Python", "Pandas", "Scikit-learn"],

    github: "https://github.com/ram-385/MoveiRecomendationSystem.git",
    demo: "#",
  },
  
];

export default function Projects() {
  return (
    <main className="Projects page">
      {/* Hero */}

      <section className="projects-hero">
        <p className="projects-tag">PROJECTS</p>

        <h1>
          Turning Ideas Into <span>Reality</span>
        </h1>

        <p className="projects-description">
          A collection of projects that reflect my journey through Artificial
          Intelligence, Machine Learning, Deep Learning, NLP, Full Stack
          Development, and modern software engineering.
        </p>
      </section>

      {/* Featured Project */}

      <section className="featured-project">

        <div className="featured-image">
          <img src={helalth} alt="Featured Project" />
        </div>

        <div className="featured-content">

          <span className="featured-badge">Featured Project</span>

          <h2>AI Powered Helth Management System</h2>

          <p>
            AI-Powered Health Management System is an intelligent healthcare platform that combines Artificial Intelligence, Machine Learning, and modern web technologies to help users monitor, manage, and improve their health. The system predicts potential health risks, analyzes medical data, provides personalized recommendations, and enables secure interaction between patients and healthcare providers through an intuitive dashboard. It is designed to support preventive healthcare by offering real-time insights, appointment management, health record tracking, and AI-assisted decision support for better patient outcomes.
          </p>

          <div className="tech-stack">

            <span>Python</span>

            <span>FastAPI</span>

            <span>React</span>

            <span>Pytorch</span>
            <span>SQl</span>
            <span>Deep Learning</span>
            <span>NLP</span>

          </div>

          <div className="project-buttons">

            <a href="#">
              <FaGithub />
              GitHub
            </a>

            <a href="#">
              <FaExternalLinkAlt />
              Live Demo
            </a>

          </div>

        </div>

      </section>


      <section className="projects-section">

        <div className="section-title">

          <span></span>

          <h2>My Projects</h2>

          <span></span>

        </div>

        <div className="projects-grid">

          {projects.map((project, index) => (

            <div className="project-card" key={index}>

              <img src={project.image} alt={project.title} />

              <div className="project-content">

                <small>{project.category}</small>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tech">

                  {project.tech.map((item, i) => (
                    <span key={i}>{item}</span>
                  ))}

                </div>

                <div className="project-links">

                  <a href={project.github}>
                    <FaGithub />
                  </a>

                  <a href={project.demo}>
                    <FaExternalLinkAlt />
                  </a>

                </div>

              </div>

            </div>

          ))}

        </div>

      </section>



      <section className="project-cta">

        <h2>Have an Interesting Project?</h2>

        <p>
          I'm always excited to work on innovative AI and software development
          ideas. Let's build something impactful together.
        </p>

        <a href="/contact">Let's Connect</a>

      </section>

    </main>
  );
}