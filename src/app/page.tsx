import Image from "next/image";
import React from "react";
import AboutCoverSection from "@/components/About/AboutCoverSection";
import Skills from "@/components/About/Skills";
import ProjectSection from "@/components/Projects/index";

export default function Home() {
  return (
    <>
      <AboutCoverSection />
      <ProjectSection />  
    </>
  );
}

