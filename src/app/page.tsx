import Image from "next/image";
import React from "react"
import Hero from "../components/hero";
import Contact from "@/components/contact";
import Projects from "@/components/projects";
import Skills from "@/components/skills";
import About_Me from "@/components/aboutme";
export default function Home() {
  return (
    <div>
      <Hero/>
      <About_Me/>
      <Projects/>
      <Skills/>
      <Contact/>
    </div>
  );
}
