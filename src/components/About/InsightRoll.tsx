"use client";
import React, { useEffect, useState } from "react";

interface InsightRollProps {
  insights: string[];
}

const InsightRoll: React.FC<InsightRollProps> = ({ insights }) => {
  const repeated = [...insights, ...insights]; // duplicate for smooth loop
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const html = document.documentElement;

    // initial check
    setIsDark(html.classList.contains("dark"));

    // watch for changes if user toggles theme dynamically
    const observer = new MutationObserver(() => {
      setIsDark(html.classList.contains("dark"));
    });

    observer.observe(html, { attributes: true, attributeFilter: ["class"] });

    return () => observer.disconnect();
  }, []);

  const containerStyle: React.CSSProperties = {
    position: "relative",
    overflow: "hidden",
    whiteSpace: "nowrap",
    width: "100%",
    background: isDark ? "#ffdb4d" : "#7B00D3", // change background based on dark mode
    color: isDark ? "#171717" : "#ffffff",       // change text color
    display: "flex",
    alignItems: "center",
    padding: "0.5rem 0",
  };

  const contentStyle: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    animation: "scrollLeft 20s linear infinite",
  };

  const keyframes = `
    @keyframes scrollLeft {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }
  `;

  return (
    <>
      <style>{keyframes}</style>

      <div style={containerStyle}>
        <div style={contentStyle}>
          {repeated.map((text, index) => (
            <div
              key={index}
              style={{
                display: "inline-flex",
                alignItems: "center",
                fontWeight: 600,
                fontSize: "1rem",
                padding: "0 1.5rem",
                letterSpacing: "0.05em",
              }}
            >
              {text}
              <span style={{ padding: "0 1rem" }}>|</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default InsightRoll;
