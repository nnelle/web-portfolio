
"use client";

import Image from "next/image";
import { skillCategories } from "@/data/skills";

import {
  ArrowUpRight,
  Mail,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const reveal = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const revealTransition = {
    duration: reduceMotion ? 0 : 0.65,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  return (
    <section className="container-custom relative flex min-h-[calc(100svh-64px)] flex-col justify-start overflow-hidden pt-6 pb-16 sm:min-h-[calc(100svh-80px)] sm:pt-8 sm:pb-20 lg:pt-10">

      {/* Ambient Background */}
      <div
        aria-hidden="true"
        className="ambient-glow -right-24 top-10 h-80 w-80 bg-[#778bd0]"
      />

      <div
        aria-hidden="true"
        className="ambient-glow -left-32 bottom-10 h-72 w-72 bg-[#806b9e]"
      />

      <div className="relative z-10 grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">

        {/* LEFT — Introduction */}
        <motion.div
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: reduceMotion ? 0 : 0.1,
              },
            },
          }}
          className="relative z-10 pt-6 lg:px-6 lg:pr-10 lg:pt-20"
        >
          {/* Availability */}
          <motion.div
            variants={reveal}
            transition={revealTransition}
            className="glass mb-7 inline-flex items-center gap-3 rounded-full px-4 py-2"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-50 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
            </span>

            <span className="text-[10px] font-semibold tracking-[0.16em] text-muted sm:text-xs">
              OPEN TO OPPORTUNITIES
            </span>
          </motion.div>

          {/* Professional Title */}
          <motion.p
            variants={reveal}
            transition={revealTransition}
            className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-primary sm:text-sm"
          >
            Computer Science Student
          </motion.p>

          {/* Main Heading */}
          <motion.h1
            variants={reveal}
            transition={revealTransition}
            className="max-w-3xl text-[clamp(2.4rem,5.5vw,4.5rem)] font-semibold leading-[1.08] tracking-[-0.055em]"
          >
            Building software
            <br />
            {" "}
            <span className="text-gradient font-normal italic">
              one idea at a time.
            </span>
          </motion.h1>

          {/* Action Buttons */}
          <motion.div
            variants={reveal}
            transition={revealTransition}
            className="mt-8 flex flex-wrap gap-3"
          >
            <motion.a
              href="#projects"
              whileHover={reduceMotion ? undefined : { y: -3 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              className="inline-flex min-h-11 items-center gap-3 rounded-full bg-linear-to-r from-[#687bb9] to-[#8275a9] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#687bb9]/15 transition-shadow hover:shadow-xl hover:shadow-[#687bb9]/25"
            >
              Explore my work
              <ArrowUpRight size={16} />
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={reduceMotion ? undefined : { y: -3 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              className="glass inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors hover:border-primary/40 hover:text-primary"
            >
              <Mail size={15} />
              Get in touch
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={reveal}
            transition={revealTransition}
            className="mt-10 flex flex-wrap items-center gap-6 border-t border-border pt-6 text-xs font-medium text-muted"
          >
            <a
              href="https://github.com/nnelle"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-primary"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/ronnelle-mendoza-246501324/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-primary"
            >
              LinkedIn
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 transition-colors hover:text-primary"
            >
              <Mail size={15} />
              Email
            </a>
          </motion.div>

          {/* About Me */}
          <motion.div
            variants={reveal}
            transition={revealTransition}
            className="mt-18 max-w-2xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary sm:text-sm">
              About Me
            </p>

            <div className="mt-7">
              <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                More than just
                <br />
                <span className="text-gradient font-normal italic">
                  writing code.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-8 text-muted sm:text-base">
                I'm a Computer Science student who enjoys turning
                ideas into practical digital solutions. I build web,
                mobile, and desktop applications, combining what I
                learn with hands-on experience to create software
                that solves real-world problems.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT — Portrait and Technologies */}
        <div className="relative mx-auto w-full max-w-430px lg:ml-auto lg:mt-0">

          {/* Portrait Animation */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: 25, scale: 0.97 }
            }
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{
              duration: reduceMotion ? 0 : 0.9,
              delay: reduceMotion ? 0 : 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative"
          >
            {/* Portrait Glow */}
            <div
              aria-hidden="true"
              className="ambient-glow inset-x-10 top-10 h-64 bg-[#778bd0]"
            />

            {/* Portrait Image */}
            <div className="relative aspect-4/5 w-full">
              <Image
                src="/images/image.png"
                alt="Professional portrait"
                fill
                priority
                sizes="(max-width: 1024px) 85vw, 430px"
                className="object-cover object-top"
              />

              {/* Subtle Dark Color Blending */}
              <div className="absolute inset-0 bg-[#101116]/10 mix-blend-multiply" />

              {/* Blue-Purple Color Grading */}
              <div className="absolute inset-0 bg-linear-to-br from-[#687bb9]/15 via-transparent to-[#8275a9]/20" />

              {/* Fade Top Edge */}
              <div className="absolute inset-x-0 top-0 h-28 bg-linear-to-b from-[#101116] to-transparent" />

              {/* Fade Bottom Edge */}
              <div className="absolute inset-x-0 bottom-0 h-64 bg-linear-to-t from-[#101116] via-[#101116]/70 to-transparent" />

              {/* Fade Left Edge */}
              <div className="absolute inset-y-0 left-0 w-20 bg-linear-to-r from-[#101116]/80 to-transparent" />

              {/* Fade Right Edge */}
              <div className="absolute inset-y-0 right-0 w-20 bg-linear-to-l from-[#101116]/80 to-transparent" />
            </div>

            {/* Personal Introduction Overlay */}
            <div className="absolute inset-x-0 bottom-0 px-5 pb-5 sm:px-7 sm:pb-7">
              <div className="max-w-xs">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                  
                </p>

                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  Curious by nature.
                  <br />
                  <span className="font-normal italic text-white/65">
                    Developer by choice.
                  </span>
                </h2>

                <p className="mt-3 text-xs leading-6 text-white/65">
                  Learning, building, and creating software
                  that makes everyday tasks easier.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Technologies and Tools */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
              delay: reduceMotion ? 0 : 0.5,
            }}
            className="relative z-10 mt-6 border-t border-border px-4 pt-5 sm:px-6"
          >
            {/* Skills Heading */}
            <div className="mb-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                Technologies & Tools
              </p>

              <h2 className="mt-1 text-lg font-semibold tracking-tight">
                My development toolkit.
              </h2>
            </div>

            {/* Compact Skill Categories */}
            <div className="grid grid-cols-2 gap-x-10 gap-y-5">
              {skillCategories.map((category) => (
                <div key={category.number}>
                  <h3 className="mb-1 text-xs font-semibold text-foreground">
                    {category.title}
                  </h3>

                  <p className="text-xs leading-6 text-muted">
                    {category.skills.map((skill, index) => (
                      <span key={skill}>
                        {index > 0 && (
                          <span className="mx-1.5 text-primary/70">
                            ·
                          </span>
                        )}
                        {skill}
                      </span>
                    ))}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
