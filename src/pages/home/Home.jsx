import React from "react";
import "./Home.css";
import Hero from "../../components/home/hero/Hero";
import Expertise from "../../components/home/expertise/Expertise";
export default function Home() {
  return (
    <main className="home page">
      <section className="home-section">
        <Hero />
      </section>

      <section className="home-section">
        <Expertise />
      </section>

    </main>
  );
}
