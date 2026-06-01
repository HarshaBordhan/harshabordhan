"use client";

import { ArrowDown, Mail, Linkedin, Github } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "./reusable/button";
import Link from "next/link";

const Hero = () => {
  const scrollProjects = () => {
    const element = document.querySelector("#projects");

    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const socialButtons = [
    { icon: Github, href: "https://github.com/HarshaBordhan" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/harsha-bordhan" },
    { icon: Mail, href: "mailto:harshabordhanc@gmail.com" },
  ];

  return (
    <section id="hero">
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-10">
        <div className="h-full relative min-h-[500px] flex flex-col justify-center sm:justify-end items-center sm:items-start flex-nowrap mb-0 sm:mb-24">
          <div className="flex flex-col items-center sm:items-start gap-10">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-6xl lg:text-[80px] font-medium font-dm-sans whitespace-pre-wrap wrap-break-word text-center sm:text-left">
                Harsha Bordhan
                {/* Developed by Harsha */}
                {/* Harsha Development */}
                {/* Code writer */}
              </h2>
              <p className="max-w-[450px] text-lg font-medium text-neutral-400 font-dm-sans whitespace-pre-wrap wrap-break-word text-center sm:text-left">
                Creating fast, flexible, and effective frontend solutions that
                fit effortlessly into your established systems
              </p>
            </div>

            <div className="flex gap-4">
              {socialButtons.map((button, index) => {
                const Icon = button.icon;

                return (
                  <Link
                    key={index}
                    href={button.href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <Button
                      variant="ghost"
                      size="icon"
                      className="hover:text-primary cursor-pointer"
                    >
                      <Icon className="w-5 h-5" />
                    </Button>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="absolute max-[768px]:left-0 right-0 bottom-0 sm:-bottom-24">
            <div className="flex flex-col items-start sm:items-end gap-1 font-dm-sans relative">
              <Link
                href="mailto:harshabordhanc@gmail.com"
                className="font-medium"
              >
                harsh@bordhan.dev
              </Link>

              <span className="text-muted-foreground">Scroll to explore</span>
              <div className="absolute hidden sm:block bottom-[-140%]">
                <Button
                  className="w-10 h-10 rounded-full border border-border cursor-pointer hover:bg-muted transition-all duration-300 animate-bounce"
                  variant="ghost"
                  size="icon"
                  onClick={scrollProjects}
                >
                  <ArrowDown size={5} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const HeroWrapper = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="min-h-screen" />;

  return <Hero />;
};
