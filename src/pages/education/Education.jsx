import React from "react";
import "./Education.css";
import education from "../../assets/education.jpg";
export default function Education() {
  return (
    <main className="Education page">

      {/* Hero */}

      <section className="education-hero">

        <div className="hero-left">

          <p className="tag">EDUCATION</p>

          <h1>
            Learning Never <span>Stops</span>
          </h1>

          <p>
            My academic journey has been focused on building strong
            fundamentals in Computer Science while continuously exploring
            Artificial Intelligence, Machine Learning, and modern software
            development through practical projects and self-learning.
          </p>

        </div>

        <div className="hero-right">
          <img src={education} alt="Education" />
        </div>

      </section>

      {/* Education */}

      <section className="education-section">

        {/* B.Tech */}

        <div className="education-card">

          <h2>Bachelor of Technology</h2>
          <span>2022 – 2026 :   Computer Science & Engineering </span>

          <h3>Shri Ram Group of Institution Jabalpur</h3>

          <br />

          <p>
            Pursuing my Bachelor's degree with a focus on Computer Science,
            Artificial Intelligence, Machine Learning, Operating Systems,
            Databases, Data Structures & Algorithms, Software Engineering,
            Linux, and Backend Development while actively building projects.
          </p>
          <br />
          <span>CGPA : 8.12</span>
        </div>

        {/* School */}

        <div className="school-cards">

          <div className="school-card">

            <h3>Higher Secondary (Class XII)</h3>
            <p>Divya Jyoti Gyan Mandir Higher Secondary School Naun Kala</p>
            <p><strong>Board :</strong> MP Board</p>

            <p><strong>Year :</strong> 2021 - 2022</p>

            <p><strong>Percentage :</strong> <span>90.6%</span></p>

          </div>

          <div className="school-card">

            <h3>Secondary (Class X)</h3>
            <p>Divya Jyoti Gyan Mandir Higher Secondary School Naun Kala</p>
            <p><strong>Board :</strong> MP Board</p>

            <p><strong>Year :</strong> 2019 - 2020</p>

            <p><strong>Percentage :</strong> <span>96.25%</span></p>

          </div>

        </div>

      </section>

      {/* Learning Journey */}

      <section className="timeline">

        <div className="timeline-heading">

          <span></span>

          <h2>Learning Journey</h2>

          <span></span>

        </div>

        <div className="timeline-grid">

          <div className="timeline-item">
            <h3>2022</h3>
            <p>
              Started programming with C++ and built a strong foundation in programming concepts.
            </p>
          </div>

          <div className="timeline-item">
            <h3>2023</h3>
            <p>
              Learned React and modern frontend development while building web applications.
            </p>
          </div>

          <div className="timeline-item">
            <h3>2024</h3>
            <p>
              Started learning Python, Data Science and Machine Learning with practical projects.
            </p>
          </div>

          <div className="timeline-item">
            <h3>2025</h3>
            <p>
              Focused on Deep Learning, NLP, FastAPI, Linux and AI model deployment.
            </p>
          </div>

          <div className="timeline-item full-width">
            <h3>2026 - Present</h3>
            <p>
              Currently learning DevOps, Docker, CI/CD, Cloud technologies and MLOps to build scalable production-ready AI applications.
            </p>
          </div>

        </div>

      </section>
    </main>
  );
}