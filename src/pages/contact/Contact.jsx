import React from "react";
import "./Contact.css";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import {
    FaEnvelope,
    FaPhoneAlt,
    FaMapMarkerAlt,
    FaGithub,
    FaLinkedin,
    FaPaperPlane,
} from "react-icons/fa";

export default function Contact() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    console.log("PUBLIC:", import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
    console.log("SERVICE:", import.meta.env.VITE_EMAILJS_SERVICE_ID);
    console.log("TEMPLATE:", import.meta.env.VITE_EMAILJS_TEMPLATE_ID);
    const handleSubmit = (e) => {
        e.preventDefault();

        setLoading(true);

        emailjs
            .send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                {
                    from_name: formData.name,
                    from_email: formData.email,
                    subject: formData.subject,
                    message: formData.message,
                },
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            )
            .then(() => {
                alert("✅ Message sent successfully!");

                setFormData({
                    name: "",
                    email: "",
                    subject: "",
                    message: "",
                });
            })
            .catch((error) => {
                console.error(error);
                alert("❌ Failed to send message. Please try again.");
            })
            .finally(() => {
                setLoading(false);
            });
    };
    return (
        <main className="Contact page">

            {/* Hero */}

            <section className="contact-hero">

                <p className="contact-tag">CONTACT</p>

                <h1>
                    Let's Build Something <span>Together</span>
                </h1>

                <p className="contact-description">
                    Whether it's an AI project, Machine Learning solution, Web
                    Application, or just a discussion about technology, I'd love to hear
                    from you. Feel free to reach out and let's create something amazing.
                </p>

            </section>

            {/* Contact Section */}

            <section className="contact-container">

                {/* Left */}

                <div className="contact-info">

                    <h2>Get In Touch</h2>

                    <p>
                        I'm always open to discussing new opportunities, freelance work,
                        collaborations, or innovative ideas.
                    </p>

                    <div className="info-card">

                        <div className="info-icon">
                            <FaEnvelope />
                        </div>

                        <div>
                            <h3>Email</h3>
                            <span>rkgautam4623@gmail.com</span>
                        </div>

                    </div>

                    <div className="info-card">

                        <div className="info-icon">
                            <FaPhoneAlt />
                        </div>

                        <div>
                            <h3>Phone</h3>
                            <span>+91 9589974764</span>
                        </div>

                    </div>

                    <div className="info-card">

                        <div className="info-icon">
                            <FaMapMarkerAlt />
                        </div>

                        <div>
                            <h3>Location</h3>
                            <span>Indore,Madhya Pradesh, India</span>
                        </div>

                    </div>

                    <div className="social-links">

                        <a href="https://github.com/ram-385" target="_blank" rel="noreferrer">
                            <FaGithub />
                        </a>

                        <a href="https://www.linkedin.com/in/ram-gautam-38046b291/" target="_blank" rel="noreferrer">
                            <FaLinkedin />
                        </a>

                    </div>

                </div>

                {/* Right */}

                <div className="contact-form-card">

                    <h2>Send a Message</h2>

                    <form className="contact-form" onSubmit={handleSubmit}>
                        <input
                            type="text"
                            name="name"
                            placeholder="Your Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Your Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="text"
                            name="subject"
                            placeholder="Subject"
                            value={formData.subject}
                            onChange={handleChange}
                            required
                        />

                        <textarea
                            rows="7"
                            name="message"
                            placeholder="Write your message..."
                            value={formData.message}
                            onChange={handleChange}
                            required
                        />
                        <button type="submit" disabled={loading}>
                            <FaPaperPlane />
                            {loading ? "Sending..." : "Send Message"}
                        </button>
                    </form>

                </div>

            </section>

        </main>
    );
}