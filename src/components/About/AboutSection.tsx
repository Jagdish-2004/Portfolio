'use client';

import React, { useEffect, useState } from "react";
import Image from "next/image";

const AboutSection: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    setDarkMode(html.classList.contains("dark"));

    const observer = new MutationObserver(() =>
      setDarkMode(html.classList.contains("dark"))
    );

    observer.observe(html, { attributes: true, attributeFilter: ["class"] });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="w-full h-screen flex flex-col md:flex-row items-center justify-center px-8 transition-colors duration-500 relative"
      style={{
        backgroundColor: darkMode ? "#1b1b1b" : "#ffffff",
        color: darkMode ? "#ffffff" : "#000000",
      }}
    >
      {/* Left Section - Image */}
      <div className="w-full md:w-1/2 flex justify-center items-center mb-8 md:mb-0">
        <Image
          src="/Image.jpg" // replace with your image
          alt="Jagdish Choudhary"
          width={400}
          height={400}
          className="rounded-xl shadow-lg transition-all duration-500"
        />
      </div>

      {/* Right Section */}
      <div className="w-full md:w-1/2 text-center md:text-left space-y-6 transition-colors duration-500 relative">
        <h1
          className="text-4xl md:text-5xl font-bold transition-colors duration-500"
          style={{ color: darkMode ? "#ffdb4d" : "#000000" }}
        >
          Hi, I'm Jagdish Choudhary
        </h1>

        <p
          className="text-lg md:text-xl max-w-lg leading-relaxed transition-colors duration-500"
          style={{ color: darkMode ? "#d1d1d1" : "#333333" }}
        >
          A passionate data science and machine learning enthusiast. I
          specialize in building intelligent systems that transform complex
          data into meaningful solutions. I believe in curiosity, creativity,
          and solving real-world problems through technology.
        </p>

        {/* Buttons */}
        <div className="flex flex-row items-center gap-4 justify-center md:justify-start">
          {/* Connect Button - directly opens LinkedIn */}
          <a
            href="https://www.linkedin.com/in/jagdish-choudhary-p2004"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold px-6 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
            style={{
              backgroundColor: darkMode ? "#ff6b00" : "#ff7f24",
              color: "#fff",
            }}
          >
            Connect
          </a>

          {/* Resume Button */}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold px-6 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
            style={{
              backgroundColor: darkMode ? "#ffffff" : "#000000",
              color: darkMode ? "#000000" : "#ffffff",
            }}
          >
            Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
