import React, { ReactNode } from "react";
import InsightRoll from "@/components/About/InsightRoll";

const insights: string[] = [
  "AIR-1143/20000+ trams  in Amazon ML Challenge",
  "Top 50 in SIH internal hackathon",
  "Finalist in Codeshatra",
  "Scored 9.34 CGPA Overall"
];

interface AboutLayoutProps {
  children: ReactNode;
}

export default function AboutLayout({ children }: AboutLayoutProps): React.ReactElement {
  return (
    <main className="w-full flex flex-col items-center justify-between">
      <InsightRoll insights={insights} />
      {children}
    </main>
  );
}
