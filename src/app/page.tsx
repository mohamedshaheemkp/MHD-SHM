"use client";

import { motion, useReducedMotion } from "motion/react";
import { Navbar } from "@/components/Navbar";
import { portfolioContent } from "@/data/content";

export default function HomePage() {
  const prefersReducedMotion = useReducedMotion();
  const { identity, about, capabilities, stack, education, links } =
    portfolioContent;

  const enterProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
      };

  const revealProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <div
      id="top"
      className="min-h-[100dvh] bg-[var(--bg-primary)] text-[var(--text-primary)]"
    >
      <Navbar />

      <main>
        {/* Hero Section */}
        <section
          aria-labelledby="hero-heading"
          className="mx-auto flex min-h-[min(calc(100svh-72px),680px)] w-full max-w-[var(--container-max)] flex-col justify-center px-5 py-12 sm:px-8 sm:py-[72px] lg:px-10 lg:py-24"
        >
          <motion.div {...enterProps} className="flex flex-col gap-9">
            <div className="flex flex-col gap-2 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-[var(--text-muted)] uppercase">
                {identity.location}
              </p>
              <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-[var(--text-secondary)] uppercase">
                {identity.role}
              </p>
            </div>

            <div className="flex flex-col gap-5">
              <h1
                id="hero-heading"
                className="font-[family-name:var(--font-display)] text-[clamp(2.25rem,6.2vw,4.5rem)] leading-[0.96] font-normal tracking-[-0.025em] text-[var(--text-primary)]"
              >
                {identity.name}
              </h1>

              <p className="max-w-[46rem] text-[clamp(1.125rem,2.2vw,1.5rem)] leading-[1.35] font-normal tracking-[-0.01em] text-[var(--text-primary)]">
                {identity.tagline}
              </p>

              <p className="max-w-[40rem] text-[var(--type-body-size)] leading-[1.6] text-[var(--text-secondary)]">
                {identity.intro}
              </p>
            </div>

            <div className="flex flex-col gap-6 border-t border-[var(--border-subtle)] pt-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-control)] bg-[var(--accent)] px-5 text-sm font-medium text-[var(--accent-ink)] transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  Explore Projects
                </a>

                {links.resume && (
                  <a
                    href={links.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-control)] border border-[var(--border-control)] px-5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    <span>Resume</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                )}

                {links.github && (
                  <a
                    href={links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-control)] border border-[var(--border-control)] px-4 font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.06em] text-[var(--text-secondary)] uppercase transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    <span>GitHub</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>

              <p className="max-w-[24rem] font-[family-name:var(--font-display)] text-lg leading-[1.45] text-[var(--text-secondary)] italic">
                {identity.voiceLine}
              </p>
            </div>
          </motion.div>
        </section>

        {/* Section 01: About & Education */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="border-t border-[var(--border-subtle)]"
        >
          <motion.div
            {...revealProps}
            className="mx-auto flex w-full max-w-[var(--container-max)] flex-col gap-8 px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-[72px]"
          >
            <div className="flex flex-col gap-2.5">
              <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-[var(--text-muted)] uppercase">
                01 / About
              </p>
              <h2
                id="about-heading"
                className="font-[family-name:var(--font-display)] text-[var(--type-h2-size)] leading-[var(--type-h2-line)] font-normal tracking-[-0.02em] text-[var(--text-primary)]"
              >
                About
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_290px] md:items-start md:gap-7 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-12">
              <p className="text-base leading-[1.65] text-[var(--text-primary)] lg:text-lg">
                {about.bio}
              </p>

              <aside
                aria-label="Education"
                className="flex flex-col gap-2.5 rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
              >
                <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-[var(--accent)] uppercase">
                  Education
                </p>
                <p className="text-base leading-[1.4] font-medium text-[var(--text-primary)]">
                  {education.degree}
                </p>
                <p className="text-sm leading-[1.5] text-[var(--text-secondary)]">
                  {education.institution}
                </p>
                <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-[var(--text-muted)] tabular-nums uppercase">
                  {education.period}
                </p>
              </aside>
            </div>
          </motion.div>
        </section>

        {/* Section 02: Capabilities & Stack */}
        <section
          id="capabilities"
          aria-labelledby="capabilities-heading"
          className="border-t border-[var(--border-subtle)]"
        >
          <motion.div
            {...revealProps}
            className="mx-auto flex w-full max-w-[var(--container-max)] flex-col gap-8 px-5 pt-10 pb-14 sm:px-8 sm:pt-14 sm:pb-[72px] lg:px-10 lg:pt-[72px] lg:pb-[88px]"
          >
            <div className="flex flex-col gap-2.5">
              <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-[var(--text-muted)] uppercase">
                02 / Capabilities &amp; Stack
              </p>
              <h2
                id="capabilities-heading"
                className="font-[family-name:var(--font-display)] text-[var(--type-h2-size)] leading-[var(--type-h2-line)] font-normal tracking-[-0.02em] text-[var(--text-primary)]"
              >
                Capabilities
              </h2>
            </div>

            <ul className="border-t border-[var(--border-subtle)]">
              {capabilities.map((item, idx) => (
                <li
                  key={item.area}
                  className="grid grid-cols-1 gap-1.5 border-b border-[var(--border-subtle)] py-4 md:grid-cols-2 md:items-center md:gap-6 md:py-[18px]"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="w-7 shrink-0 font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-[var(--text-muted)] tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[17px] leading-[1.35] font-medium text-[var(--text-primary)]">
                      {item.area}
                    </span>
                  </div>
                  <p className="pl-11 text-[15px] leading-[1.5] text-[var(--text-secondary)] md:pl-0">
                    {item.focus}
                  </p>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-3 pt-2">
              <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-[var(--text-muted)] uppercase">
                Core Stack
              </p>
              <ul
                aria-label="Core technical stack"
                className="flex flex-wrap gap-2"
              >
                {stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 font-[family-name:var(--font-mono)] text-xs text-[var(--text-secondary)]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </section>
      </main>
    </div>
  );
}
