import React from "react";
import "./Hero.css";
import profile from "../../../assets/rk.png";
import resume from "../../../assets/ram_gautam_cv.pdf";
export default function Hero() {
  return (
    <section className="Hero">

      <div className="leftside">

        <div className="Heading">

          <p className="intro">👋 Hello, I'm</p>

          <h1>
            Ram <span>Gautam</span>
          </h1>

        </div>

        <p className="summary">
          Passionate about Artificial Intelligence and Data Science, I develop
          intelligent applications using Machine Learning, Deep Learning, NLP,
          Python, PyTorch, FastAPI, and SQL. I enjoy solving complex problems
          through data-driven approaches and building scalable AI solutions that
          create real-world impact.
        </p>

        <div className="resume_btn">
          <a href={resume} download="Ram_Gautam_Resume.pdf">
            <button>Download Resume</button>
          </a>
        </div>

      </div>

      <div className="rightside">
        <div className="profile-picture">
          <img src={profile} alt="Ram Gautam" />
        </div>
      </div>

    </section>
  );
}