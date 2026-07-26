import React from "react";
import "./Skill.css";

import {
    FaPython,
    FaReact,
    FaHtml5,
    FaCss3Alt,
    FaJs,
    FaDatabase,
    FaDocker,
    FaLinux,
    FaGitAlt,
    FaGithub,
    FaAws,
} from "react-icons/fa";

import {
    SiCplusplus,
    SiTensorflow,
    SiPytorch,
    SiFastapi,
    SiFlask,
    SiMysql,
    SiMongodb,
    SiSqlite,
    SiScikitlearn,
    SiPandas,
    SiNumpy,
    SiOpencv,
    SiNginx,
    SiJupyter,
    SiPostman,
    SiFigma,
} from "react-icons/si";

const skillSections = [
    {
        title: "Programming Languages",
        skills: [
            { icon: <FaPython />, name: "Python", level: 95 },
            { icon: <SiCplusplus />, name: "C++", level: 88 },
            { icon: <FaJs />, name: "JavaScript", level: 82 },
            { icon: <FaDatabase />, name: "SQL", level: 85 },
        ],
    },

    {
        title: "Artificial Intelligence & Machine Learning",
        skills: [
            { icon: <SiScikitlearn />, name: "Machine Learning", level: 92 },
            { icon: <SiTensorflow />, name: "TensorFlow", level: 82 },
            { icon: <SiPytorch />, name: "PyTorch", level: 80 },
            { icon: <SiPandas />, name: "Pandas", level: 94 },
            { icon: <SiNumpy />, name: "NumPy", level: 92 },
            { icon: <SiOpencv />, name: "OpenCV", level: 82 },
            { icon: <FaPython />, name: "NLP", level: 90 },
            { icon: <FaPython />, name: "Deep Learning", level: 88 },
        ],
    },

    {
        title: "Backend Development",
        skills: [
            { icon: <SiFastapi />, name: "FastAPI", level: 90 },
            { icon: <FaDatabase />, name: "REST APIs", level: 90 },
        ],
    },

    {
        title: "Frontend Development",
        skills: [
            { icon: <FaReact />, name: "React", level: 70 },
            { icon: <FaHtml5 />, name: "HTML5", level: 95 },
            { icon: <FaCss3Alt />, name: "CSS3", level: 90 },
            { icon: <FaJs />, name: "JavaScript", level: 80 },
        ],
    },

    {
        title: "Databases",
        skills: [
            { icon: <SiMysql />, name: "MySQL", level: 88 },
        ],
    },

    {
        title: "DevOps & Linux",
        skills: [
            { icon: <FaLinux />, name: "Linux", level: 90 },
            { icon: <FaDocker />, name: "Docker", level: 72, learning: true },
            { icon: <FaGitAlt />, name: "Git", level: 88 },
            { icon: <FaGithub />, name: "GitHub", level: 90 },
            { icon: <FaAws />, name: "AWS", level: 55, learning: true },
            { icon: <FaLinux />, name: "Cron Jobs", level: 88 },
            { icon: <FaDocker />, name: "MLOps", level: 40, learning: true },
        ],
    },

    {
        title: "Developer Tools",
        skills: [
            { icon: <SiJupyter />, name: "Jupyter Notebook", level: 95 },
            { icon: <FaGithub />, name: "GitHub", level: 90 },
            { icon: <SiPostman />, name: "Postman", level: 88 },
            { icon: <SiFigma />, name: "Figma", level: 20 },
        ],
    },
];

export default function Skills() {
    return (
        <main className="Skills page">
            {/* Hero */}

            <section className="skills-hero">

                <h1>
                    Technologies I <span>Work With</span>
                </h1>

                <p className="skills-description">
                    My expertise comes from continuously building projects, solving
                    real-world problems, and learning modern technologies across AI,
                    Machine Learning, Backend Development, Frontend Development, Linux,
                    and DevOps.
                </p>
            </section>

            {/* Skill Sections */}

            {skillSections.map((section, index) => (
                <section className="skill-section" key={index}>
                    <div className="section-heading">
                        <span></span>

                        <h2>{section.title}</h2>

                        <span></span>
                    </div>

                    <div className="skills-grid">
                        {section.skills.map((skill, i) => (
                            <div className="skill-card" key={i}>
                                <div className="skill-top">
                                    <div className="skill-icon">{skill.icon}</div>

                                    <div className="skill-info">
                                        <h3>{skill.name}</h3>

                                        {skill.learning && (
                                            <small className="learning-badge">
                                                Learning
                                            </small>
                                        )}
                                    </div>

                                    <span className="percentage">{skill.level}%</span>
                                </div>

                                <div className="progress-bar">
                                    <div
                                        className="progress-fill"
                                        style={{ width: `${skill.level}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            ))}
        </main>
    );
}