import React from "react";
import AboutCoverSection from "@/components/About/AboutCoverSection";

import Skills from "@/components/About/Skills";
import Link from "next/link";

export const metadata: { title: string; description: string } = {
  title: "About Me",
  description: "Here are some details about my self.",
};

export default function About(): React.ReactElement {
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(AboutCoverSection, null),
    React.createElement(Skills, null),
    React.createElement(
      "h2",
      {
        className:
          "mt-8 font-semibold text-lg md:text-2xl self-start mx-5 xs:mx-10 sm:mx-12 md:mx-16 lg:mx-20 text-dark dark:text-light dark:font-normal",
      },
      "Have a project in mind? Reach out to me 📞 from ",
      React.createElement(
        Link,
        {
          href: "/contact",
          className: "!underline underline-offset-2",
        },
        "here"
      ),
      " and let's make it happen."
    )
  );
}

