import React from "react";
import Hero from "../Hero";
import About from "../About";
import Skills from "../Skills";
import Projects from "../Projects";
import Contact from "../Contact";
import Experience from "../Experience";
import TestTheme from "../TestTheme";
export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      {/* <TestTheme /> */}
    </>
  );
}
