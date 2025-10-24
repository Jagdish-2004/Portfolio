"use client";
import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { GithubIcon, LinkedinIcon, TwitterIcon, DribbbleIcon } from "@/components/Icons";
import {siteMetadata} from "@/utils/siteMetaData";

const Footer: React.FC = () => {
  const { register, handleSubmit } = useForm();
  const onSubmit = (data: Record<string, any>) => console.log(data);

  const [isDark, setIsDark] = useState(false);

  // Detect dark mode on client
  useEffect(() => {
    const html = document.documentElement;
    const checkDark = () => {
      setIsDark(html.classList.contains("dark"));
    };

    checkDark(); // initial check

    // Optional: listen for changes (if user toggles theme)
    const observer = new MutationObserver(checkDark);
    observer.observe(html, { attributes: true, attributeFilter: ["class"] });

    return () => observer.disconnect();
  }, []);

  const footerBgColor = isDark ? "#ffdb4d" : "#1b1b1b";
  const textColor = isDark ? "#1b1b1b" : "#ffff";

  return (
    <footer
      style={{ backgroundColor: footerBgColor, color: textColor }}
      className="mt-16 rounded-2xl m-2 sm:m-10 flex flex-col items-center transition-colors duration-300"
    >
      <h3 className="mt-16 font-medium text-center capitalize text-2xl sm:text-3xl lg:text-4xl px-4">
        Interesting Stories | Updates | Guides
      </h3>

      <p className="mt-5 px-4 text-center w-full sm:w-3/5 font-light text-sm sm:text-base">
        Subscribe to learn about new technology and updates.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-6 w-fit sm:min-w-[384px] flex items-stretch p-1 sm:p-2 rounded"
      >
        <input
          type="email"
          placeholder="Enter your email"
          {...register("email", { required: true, maxLength: 80 })}
          className="w-full bg-transparent pl-2 sm:pl-0 focus:ring-0 border-0 border-b mr-2 pb-1"
          style={{ color: textColor, borderColor: textColor }}
        />
        <input
          type="submit"
          value="Submit"
          className="cursor-pointer font-medium rounded px-3 sm:px-5 py-1"
          style={{ backgroundColor: textColor, color: footerBgColor }}
        />
      </form>

      <div className="flex items-center mt-8">
        <a href={siteMetadata.linkedin} className="inline-block w-6 h-6 mr-4" target="_blank" rel="noopener noreferrer">
          <LinkedinIcon className="hover:scale-125 transition-all ease duration-200" />
        </a>
        <a href={siteMetadata.twitter} className="inline-block w-6 h-6 mr-4" target="_blank" rel="noopener noreferrer">
          <TwitterIcon className="hover:scale-125 transition-all ease duration-200" />
        </a>
        <a href={siteMetadata.github} className="inline-block w-6 h-6 mr-4" target="_blank" rel="noopener noreferrer">
          <GithubIcon className="hover:scale-125 transition-all ease duration-200" />
        </a>
        <a href={siteMetadata.dribbble} className="inline-block w-6 h-6 mr-4" target="_blank" rel="noopener noreferrer">
          <DribbbleIcon className="hover:scale-125 transition-all ease duration-200" />
        </a>
      </div>

      <div className="w-full mt-16 md:mt-24 relative font-medium border-t border-solid py-6 px-8 flex flex-col md:flex-row items-center justify-between">
        <span className="text-center">&copy;2025 JackCode's. All rights reserved.</span>
        <div className="text-center">
          Made with &hearts; by Jagdish
        </div>
      </div>
    </footer>
  );
};

export default Footer;
