import React from "react";
import "./About.css";
import profile from "../../assets/rk.png";
import { NavLink } from "react-router-dom";

export default function About() {
  return (
    <main className="About page">

      {/* Hero */}

      <section className="about-hero">

        <div className="about-content">

          <p className="about-tag">ABOUT ME</p>

          <h1>
            Passionate AI &
            <span> Machine Learning Engineer</span>
          </h1>

          <p className="about-description">
            I'm Ram Gautam, an AI & Machine Learning enthusiast who enjoys
            building intelligent applications using Python, Machine Learning,
            Deep Learning, NLP, FastAPI, and modern web technologies. I love
            solving real-world problems through data-driven solutions and
            continuously learning new technologies.
          </p>

        </div>

        <div className="about-image">

          <img src={profile} alt="Ram Gautam" />

        </div>

      </section>

      {/* My Journey */}

      <section className="my-journey">

        <div className="section-title">
          <h2>My Journey</h2>
        </div>

        <div className="journey-content">
          <p>My journey into technology has been anything but straightforward.</p>
          <p>
            When I joined college, I barely knew how to use a computer. Over time, I learned C++ and mistakenly believed that every programming language was almost the same, so I didn't take Python seriously. That changed in my third year when I saw my classmates building AI-powered applications while I had only built a simple React To-Do app. That moment made me realize how much I still had to learn.
          </p>

          <p>
            I started learning Python, Machine Learning, and Data Science. At first, I only understood the basics, but when I began building real projects, I struggled with fundamental Python concepts like file handling, lambda functions, list comprehensions, and data processing. Instead of moving ahead without understanding them, I went back and learned Python properly from the ground up.
          </p>

          <p>
            From there, I gradually explored Machine Learning, Deep Learning, NLP, FastAPI, Linux, and backend development. Most of my college projects were built independently, which meant I had to handle everything—from writing backend APIs and training ML models to building the frontend and integrating the complete application. Although challenging, it taught me how to learn independently and solve problems without relying on others.
          </p>

          <p>
            Today, I build machine learning models, write Linux automation scripts, work with backend technologies, and continue expanding my skills into DevOps because modern AI systems require much more than just building models
          </p>
          <p>
            Looking back, the person who once didn't even know how to operate a computer is now building AI applications and still learning every day. That journey reminds me that consistency and curiosity matter far more than where you start.
          </p>

        </div>

      </section>

      {/* CTA */}

      <section className="about-cta">

        <h2>Let's Build Something Amazing Together</h2>

        <p>
          I'm always excited to collaborate on innovative AI and software
          development projects.
        </p>

        <NavLink to="/Contact" className="cta-btn">
          Contact Me
        </NavLink>

      </section>

    </main>
  );
}