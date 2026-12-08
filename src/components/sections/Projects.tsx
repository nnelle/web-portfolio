"use client";

import {
  ArrowUpRight,
  Code2,
  ExternalLink,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import { projects } from "@/data/projects";

export default function Projects() {
  const reduceMotion = useReducedMotion();

  const reveal = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
  };

  const revealTransition = {
    duration: reduceMotion ? 0 : 0.7,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  return (
    <motion.section
      id="projects"
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={reveal}
      transition={revealTransition}
      className="section-divider container-custom scroll-mt-24 py-20 sm:py-28"
    >
      {/* Heading */}
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary sm:text-sm">
            Selected work
          </p>

          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Things I've worked on.
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base">
            A collection of projects where I turned ideas into
            practical applications, explored different technologies,
            and put my development skills into practice.
          </p>
        </div>

        <div className="flex items-center gap-3 text-sm text-muted">
          <span className="text-3xl font-semibold tracking-tight text-foreground">
            06
          </span>
          <span className="max-w-20 leading-5">
            Projects showcased
          </span>
        </div>
      </div>

      {/* Featured Projects */}
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {projects
          .filter((project) => project.featured)
          .map((project) => {
            const ProjectIcon = project.icon;

            const backgroundImage =
              project.title === "Naval Doctors HCI"
                ? "/images/naval-doctors.png"
                : "/images/rocks.png";

            return (
              <motion.article
                key={project.number}
                whileHover={reduceMotion ? undefined : { y: -6 }}
                transition={{ duration: 0.3 }}
                className="glass-card group relative flex h-full flex-col overflow-hidden rounded-3xl"
              >
                {/* Project Background Image */}
                <div className="relative flex min-h-64 items-center justify-center overflow-hidden sm:min-h-72">
                  <div
                    className="absolute inset-0 scale-100 bg-cover bg-center transition-all duration-700 ease-out group-hover:scale-110"
                    style={{
                      backgroundImage: `url('${backgroundImage}')`,
                    }}
                  />

                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-[#101116]/45 transition-opacity duration-500 group-hover:opacity-0" />

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-linear-to-t from-[#101116]/75 via-[#101116]/15 to-[#101116]/20 transition-opacity duration-500 group-hover:opacity-20" />

                  {/* Project Labels */}
                  <span className="absolute left-6 top-6 rounded-full border border-white/15 bg-black/30 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-white/80 backdrop-blur-md">
                    Latest project
                  </span>

                  <span className="absolute right-6 top-6 text-xs font-medium text-white/60">
                    {project.number}
                  </span>

                  {/* Center Icon */}
                  <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-white/20 bg-black/20 shadow-2xl backdrop-blur-md transition-all duration-500 group-hover:scale-110 group-hover:border-white/30 group-hover:bg-black/10 sm:h-28 sm:w-28">
                    <ProjectIcon
                      size={48}
                      strokeWidth={1.2}
                      className="text-white"
                    />
                  </div>

                  {/* Bottom Category */}
                  <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between">
                    <span className="text-xs font-medium text-white/80">
                      {project.category}
                    </span>
                    <Code2 size={18} className="text-white/60" />
                  </div>
                </div>

                {/* Project Details */}
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <h3 className="text-2xl font-semibold tracking-tight transition-colors group-hover:text-primary">
                    {project.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-7 text-muted">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-xs font-medium text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Link */}
                  <div className="mt-7 border-t border-border pt-5">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-primary"
                    >
                      {project.linkLabel}
                      <ExternalLink size={15} />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
      </div>

      {/* Other Projects */}
      <div className="mt-16">
        <div className="mb-7">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            More projects
          </p>

          <h3 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
            Other things I've built.
          </h3>
        </div>

        {/* Four compact cards in one row on large screens */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {projects
            .filter((project) => !project.featured)
            .map((project) => {
              const ProjectIcon = project.icon;

              return (
                <motion.article
                  key={project.number}
                  whileHover={reduceMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="glass-card group flex flex-col rounded-2xl p-4 transition-colors duration-300 hover:border-primary/30 sm:p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-linear-to-br ${project.accent}`}
                    >
                      <ProjectIcon
                        size={19}
                        strokeWidth={1.6}
                        className="text-foreground"
                      />
                    </div>

                    <span className="text-[10px] font-medium text-muted/60">
                      {project.number}
                    </span>
                  </div>

                  <p className="mt-4 text-[9px] font-semibold uppercase tracking-[0.13em] text-primary">
                    {project.category}
                  </p>

                  <h4 className="mt-2 text-base font-semibold leading-snug tracking-tight transition-colors group-hover:text-primary">
                    {project.title}
                  </h4>

                  <p className="mt-2 flex-1 text-xs leading-6 text-muted">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/[0.035] px-2 py-1 text-[10px] font-medium text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 border-t border-border pt-3">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted transition-colors hover:text-primary"
                    >
                      {project.linkLabel}
                      <ArrowUpRight
                        size={14}
                        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </a>
                  </div>
                </motion.article>
              );
            })}
        </div>
      </div>

      {/* GitHub Link */}
      <div className="mt-12 flex flex-col items-center justify-center gap-4 rounded-2xl border border-white/10 bg-white/2.5 px-6 py-8 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <h3 className="font-semibold">
            Interested in more of my work?
          </h3>
          <p className="mt-1 text-sm text-muted">
            Explore my repositories and development projects on GitHub.
          </p>
        </div>

        <a
          href="https://github.com/nnelle"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold transition-colors hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
        >
          Visit GitHub
          <ExternalLink size={15} />
        </a>
      </div>
    </motion.section>
  );
}