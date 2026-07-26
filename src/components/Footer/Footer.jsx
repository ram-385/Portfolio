import React from "react";
import "./Footer.css";
import { NavLink } from "react-router-dom";

import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaEnvelope,
  FaArrowUp,
  FaKaggle,
} from "react-icons/fa";

import { FaXTwitter } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="Footer">

      <div className="footer-top">

        {/* Brand */}

        <div className="footer-brand">

          <h2>
            Ram <span>Gautam</span>
          </h2>

          <p>
            AI & Machine Learning Engineer passionate about building intelligent,
            scalable, and data-driven solutions that solve real-world problems.
          </p>

        </div>

        {/* Quick Links */}

        <div className="footer-links">

          <h3>Quick Links</h3>

          <NavLink to="/">Home</NavLink>
          <NavLink to="/skills">Skills</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/contact">Contact</NavLink>

        </div>

        {/* Explore */}

        <div className="footer-work">

          <h3>Explore My Work</h3>

          <a
            href="https://github.com/ram-385"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
            GitHub
          </a>

          <a
            href="https://www.kaggle.com/gautamlab"
            target="_blank"
            rel="noreferrer"
          >
            <FaKaggle />
            Kaggle
          </a>

          <a
            href="https://leetcode.com/u/Ram_Gautam/"
            target="_blank"
            rel="noreferrer"
          >
            <SiLeetcode />
            LeetCode
          </a>

        </div>

        {/* Social */}

        <div className="footer-social">

          <h3>Social</h3>

          <a
            href="https://www.linkedin.com/in/ram-gautam-38046b291/"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
            LinkedIn
          </a>

          <a
            href="https://x.com/rkgauta4623"
            target="_blank"
            rel="noreferrer"
          >
            <FaXTwitter />
            X (Twitter)
          </a>

          <a
            href="https://www.instagram.com/rk_gautam_46.23_/"
            target="_blank"
            rel="noreferrer"
          >
            <FaInstagram />
            Instagram
          </a>

          <a href="mailto:rkgautam4623@gmail.com">
            <FaEnvelope />
            Email
          </a>

        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} Ram Gautam. All Rights Reserved.
        </p>

        <button
          className="scroll-top"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
        >
          <FaArrowUp />
        </button>

      </div>

    </footer>
  );
}