import React from "react";
import "./Expertise.css";

import {
  FaBrain,
  FaRobot,
  FaDatabase,
  FaPython,
  FaServer,
  FaChartLine,
} from "react-icons/fa";

const expertise = [
  {
    icon: <FaBrain />,
    title: "Machine Learning",
    desc: "Building predictive models using supervised and unsupervised learning algorithms."
  },
  {
    icon: <FaRobot />,
    title: "Deep Learning",
    desc: "Developing neural network solutions with PyTorch for complex AI applications."
  },
  {
    icon: <FaChartLine />,
    title: "Natural Language Processing",
    desc: "Designing intelligent NLP systems for text analysis, classification, and language understanding."
  },
  {
    icon: <FaPython />,
    title: "Python Development",
    desc: "Writing clean, scalable, and efficient Python code for AI and backend systems."
  },
  {
    icon: <FaServer />,
    title: "FastAPI Development",
    desc: "Building high-performance REST APIs for deploying AI and Machine Learning models."
  },
  {
    icon: <FaDatabase />,
    title: "SQL & Data Science",
    desc: "Extracting insights from data through SQL, analysis, visualization, and statistical techniques."
  },
];

export default function Expertise() {
  return (
    <section className="Expertise">

      <div className="section-title">
        <h2>My Expertise</h2>
      </div>

      <div className="expertise-grid">

        {expertise.map((item, index) => (
          <div className="expertise-card" key={index}>

            <div className="expertise-icon">
              {item.icon}
            </div>

            <h3>{item.title}</h3>

            <p>{item.desc}</p>

          </div>
        ))}

      </div>

    </section>
  );
}