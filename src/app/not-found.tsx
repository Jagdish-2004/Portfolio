import React from "react";
import Link from "next/link";

export default function NotFound(): React.ReactElement {
  return React.createElement(
    "main",
    { className: "my-32 w-full dark:bg-dark flex justify-center font-mr" },
    React.createElement(
      "div",
      { className: "relative flex flex-col items-center justify-center" },
      React.createElement(
        "h1",
        {
          className:
            "inline-block text-dark dark:text-light text-6xl font-bold w-full capitalize xl:text-8xl text-center",
        },
        "404"
      ),
      React.createElement(
        "h2",
        {
          className:
            "inline-block text-dark dark:text-light text-5xl font-bold w-full capitalize xl:text-6xl text-center mt-4 tracking-wide leading-snug",
        },
        "Page Not Found!"
      ),
      React.createElement(
        Link,
        {
          href: "/",
          className:
            "self-center mt-8 inline-block rounded-lg border-2 border-solid bg-dark px-4 py-2 font-semibold text-light hover:border-dark hover:bg-light hover:text-dark dark:bg-light dark:text-dark hover:dark:bg-dark hover:dark:text-light hover:dark:border-light",
        },
        "Go To Home"
      )
    )
  );
}
