"use client";

import { motion, useReducedMotion } from "motion/react";
import { ParticleWordmark } from "@/components/Effects";
import { Navbar } from "@/components/Navbar";
import { portfolioContent } from "@/data/content";

const HERO_PREVIEW_REEL = [
  {
    title: "AgriAI",
    meta: "2025–2026 · CV",
    href: "#projects",
    accentGlow: true,
  },
  {
    title: "Smart Folder Organiser",
    meta: "2026 · Automation",
    href: "#projects",
    accentGlow: false,
  },
  {
    title: "Revoro Mods",
    meta: "2025 · Brand ID",
    href: "#design",
    accentGlow: true,
  },
  {
    title: "Royal Gryphon",
    meta: "2022 · Motion",
    href: "#design",
    accentGlow: false,
  },
] as const;

export default function HomePage() {
  const prefersReducedMotion = useReducedMotion();
  const {
    identity,
    about,
    capabilities,
    stack,
    education,
    engineeringProjects,
    designSection,
    experience,
    certificates,
    links,
  } = portfolioContent;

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
        initial: { opacity: 0, y: 14 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.12 },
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
          className="mx-auto flex min-h-[min(calc(100svh-80px),760px)] w-full max-w-[var(--container-max)] flex-col justify-center px-5 pt-8 pb-11 sm:px-8 sm:pt-11 sm:pb-14 lg:px-10 lg:pt-14 lg:pb-[72px]"
        >
          <motion.div {...enterProps} className="flex flex-col gap-8">
            <div className="flex flex-col gap-2 border-b border-[var(--border-subtle)] pb-4 sm:flex-row sm:items-center sm:justify-between">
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
                className="font-[family-name:var(--font-display)] text-[var(--type-hero-size)] leading-[var(--type-hero-line)] font-normal tracking-[var(--type-hero-track)] text-[var(--text-primary)]"
              >
                {identity.name}
              </h1>

              <p className="max-w-[46rem] text-[clamp(1.125rem,2.1vw,1.5rem)] leading-[1.35] font-normal tracking-[-0.01em] text-[var(--text-primary)]">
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

            {/* 4-up Studio Preview Strip (no stock images, no Clothmate) */}
            <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-3.5">
              {HERO_PREVIEW_REEL.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  style={{
                    background: item.accentGlow
                      ? "radial-gradient(circle at 50% 0%, rgba(255, 82, 38, 0.14) 0%, rgba(19, 19, 22, 1) 75%)"
                      : "radial-gradient(circle at 50% 0%, rgba(242, 239, 233, 0.08) 0%, rgba(19, 19, 22, 1) 75%)",
                  }}
                  className="group flex min-h-[136px] flex-col justify-between rounded-[14px] border border-[var(--border-subtle)] p-3.5 transition-colors duration-200 hover:border-[var(--border-control)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:min-h-[168px] sm:p-4"
                >
                  <span className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                    Asset Pending
                  </span>
                  <div className="flex flex-col gap-1">
                    <span className="font-[family-name:var(--font-display)] text-lg leading-[1.1] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)] sm:text-[22px]">
                      {item.title}
                    </span>
                    <span className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-[var(--text-muted)] uppercase">
                      {item.meta}
                    </span>
                  </div>
                </a>
              ))}
            </div>

            {/* Carried-over 4-column spec strip */}
            <dl className="grid grid-cols-1 gap-4 border-t border-[var(--border-subtle)] pt-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              <div className="flex flex-col gap-1">
                <dt className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-[var(--text-muted)] uppercase">
                  Role
                </dt>
                <dd className="text-sm leading-[1.45] text-[var(--text-primary)]">
                  {identity.role}
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-[var(--text-muted)] uppercase">
                  Based In
                </dt>
                <dd className="text-sm leading-[1.45] text-[var(--text-primary)]">
                  {identity.location}
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-[var(--text-muted)] uppercase">
                  Experience
                </dt>
                <dd className="text-sm leading-[1.45] text-[var(--text-primary)]">
                  {experience[0].organization} · {experience[1].organization}
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-[var(--text-muted)] uppercase">
                  Availability
                </dt>
                <dd className="inline-flex items-center gap-2 text-sm leading-[1.45] text-[var(--text-primary)]">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[var(--accent)]"
                  />
                  <span>Available worldwide</span>
                </dd>
              </div>
            </dl>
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
            className="mx-auto flex w-full max-w-[var(--container-max)] flex-col gap-8 px-5 py-14 sm:px-8 sm:py-[72px] lg:px-10 lg:py-24"
          >
            <div className="flex flex-col gap-2.5">
              <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-[var(--text-muted)] uppercase">
                01 / About
              </p>
              <h2
                id="about-heading"
                className="font-[family-name:var(--font-display)] text-[clamp(1.625rem,3vw,2.25rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[var(--text-primary)]"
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
                className="flex flex-col gap-2.5 rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7"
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
            className="mx-auto flex w-full max-w-[var(--container-max)] flex-col gap-8 px-5 py-14 sm:px-8 sm:py-[72px] lg:px-10 lg:py-24"
          >
            <div className="flex flex-col gap-2.5">
              <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-[var(--text-muted)] uppercase">
                02 / Capabilities &amp; Stack
              </p>
              <h2
                id="capabilities-heading"
                className="font-[family-name:var(--font-display)] text-[clamp(1.625rem,3vw,2.25rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[var(--text-primary)]"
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

        {/* Section 03: Engineering Projects (Centered Editorial Header + 16px Showcase Cards) */}
        <section
          id="projects"
          aria-labelledby="projects-heading"
          className="border-t border-[var(--border-subtle)]"
        >
          <motion.div
            {...revealProps}
            className="mx-auto flex w-full max-w-[var(--container-max)] flex-col gap-12 px-5 py-14 sm:px-8 sm:py-[72px] lg:px-10 lg:py-28"
          >
            <div className="mx-auto flex max-w-[32.5rem] flex-col items-center gap-2.5 text-center">
              <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-[var(--text-muted)] uppercase">
                03 / Selected Engineering
              </p>
              <h2
                id="projects-heading"
                className="font-[family-name:var(--font-display)] text-[var(--type-h2-size)] leading-[var(--type-h2-line)] font-normal tracking-[-0.025em] text-[var(--text-primary)]"
              >
                Engineering Projects
              </h2>
              <p className="text-[var(--type-body-size)] leading-[1.6] text-[var(--text-secondary)]">
                Computer vision, file-system automation, and confidential engineering work.
              </p>
            </div>

            <div className="flex flex-col gap-7">
              {engineeringProjects.map((project, idx) => (
                <article
                  key={project.id}
                  className="flex flex-col gap-6 rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-8 lg:p-9"
                >
                  <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
                    <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-[var(--text-muted)] uppercase">
                      {project.period} · {project.kind} · {project.status}
                    </p>
                    <span
                      className={`rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] uppercase ${
                        project.isNda
                          ? "text-[var(--text-secondary)]"
                          : "text-[var(--accent)]"
                      }`}
                    >
                      {project.category}
                    </span>
                  </div>

                  {!project.isNda && project.visualPlaceholder && (
                    <div
                      role="img"
                      aria-label={project.visualPlaceholder.alt}
                      style={{
                        background:
                          idx === 0
                            ? "radial-gradient(circle at 50% 0%, rgba(255, 82, 38, 0.12) 0%, rgba(11, 11, 12, 1) 75%)"
                            : "radial-gradient(circle at 50% 0%, rgba(242, 239, 233, 0.08) 0%, rgba(11, 11, 12, 1) 75%)",
                      }}
                      className="flex min-h-[190px] flex-col items-center justify-center gap-2 rounded-[var(--radius-stage)] border border-dashed border-[var(--border-control)] p-7 text-center sm:min-h-[240px] lg:min-h-[300px]"
                    >
                      <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-[var(--text-secondary)] uppercase">
                        {project.visualPlaceholder.label}
                      </p>
                      <p className="text-[13px] text-[var(--text-muted)]">
                        Visual asset pending upload · No stock imagery
                      </p>
                    </div>
                  )}

                  <div className="flex flex-col gap-3">
                    <h3 className="font-[family-name:var(--font-display)] text-[clamp(1.75rem,3vw,2.125rem)] leading-[1.1] font-normal text-[var(--text-primary)]">
                      {project.title}
                    </h3>
                    <p className="max-w-[48rem] text-[var(--type-body-size)] leading-[1.6] text-[var(--text-secondary)]">
                      {project.summary}
                    </p>
                    {project.details.map((line) => (
                      <p
                        key={line}
                        className="max-w-[48rem] text-sm leading-[1.6] text-[var(--text-secondary)]"
                      >
                        {line}
                      </p>
                    ))}
                    {(project.modelInfo || project.datasetInfo) && (
                      <p className="font-[family-name:var(--font-mono)] text-xs leading-[1.6] text-[var(--text-secondary)]">
                        {[
                          project.modelInfo ? `Model: ${project.modelInfo}` : null,
                          project.datasetInfo
                            ? `Dataset: ${project.datasetInfo}`
                            : null,
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    )}
                  </div>

                  {project.metrics && (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {project.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="flex flex-col gap-1 rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4"
                        >
                          <span className="font-[family-name:var(--font-mono)] text-[22px] font-medium text-[var(--text-primary)] tabular-nums">
                            {metric.value}
                          </span>
                          <span className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-[var(--text-muted)] uppercase">
                            {metric.label} (Test Set)
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {project.simulatedDemoNote && (
                    <div className="flex flex-col gap-1 rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3.5">
                      <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-[var(--accent)] uppercase">
                        Simulated Demo Notice
                      </p>
                      <p className="text-[13px] leading-[1.5] text-[var(--text-secondary)]">
                        {project.metricsSourceNote} {project.simulatedDemoNote}
                      </p>
                    </div>
                  )}

                  {(project.stack || project.repoUrl) && (
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      {project.stack ? (
                        <ul className="flex flex-wrap gap-2">
                          {project.stack.map((tech) => (
                            <li
                              key={tech}
                              className="rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1.5 font-[family-name:var(--font-mono)] text-xs text-[var(--text-secondary)]"
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <span />
                      )}

                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-control)] border border-[var(--border-control)] px-4 font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.06em] text-[var(--text-primary)] uppercase transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                        >
                          <span>GitHub Repo</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Section 04: Design (Centered Editorial Header + Brief Mentions) */}
        <section
          id="design"
          aria-labelledby="design-heading"
          className="border-t border-[var(--border-subtle)]"
        >
          <motion.div
            {...revealProps}
            className="mx-auto flex w-full max-w-[var(--container-max)] flex-col gap-12 px-5 py-14 sm:px-8 sm:py-[72px] lg:px-10 lg:py-28"
          >
            <div className="mx-auto flex max-w-[32.5rem] flex-col items-center gap-2.5 text-center">
              <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-[var(--text-muted)] uppercase">
                04 / Visual &amp; Brand Work
              </p>
              <h2
                id="design-heading"
                className="font-[family-name:var(--font-display)] text-[var(--type-h2-size)] leading-[var(--type-h2-line)] font-normal tracking-[-0.025em] text-[var(--text-primary)]"
              >
                Design
              </h2>
              <p className="text-[var(--type-body-size)] leading-[1.6] text-[var(--text-secondary)]">
                Brief mentions of brand identity, poster work, and motion studies.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {designSection.mentions.map((item, idx) => (
                <article
                  key={item.id}
                  className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7"
                >
                  <div
                    role="img"
                    aria-label={item.visualPlaceholder.alt}
                    style={{
                      background:
                        idx === 0
                          ? "radial-gradient(circle at 50% 0%, rgba(255, 82, 38, 0.1) 0%, rgba(11, 11, 12, 1) 75%)"
                          : "radial-gradient(circle at 50% 0%, rgba(242, 239, 233, 0.07) 0%, rgba(11, 11, 12, 1) 75%)",
                    }}
                    className="flex h-[170px] items-center justify-center rounded-[10px] border border-dashed border-[var(--border-control)] p-5 text-center sm:h-[220px]"
                  >
                    <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-[var(--text-secondary)] uppercase">
                      {item.visualPlaceholder.label}
                    </p>
                  </div>

                  <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-[var(--text-muted)] uppercase">
                    {item.period} · {item.context} · {item.status}
                  </p>
                  <h3 className="font-[family-name:var(--font-display)] text-[26px] leading-[1.15] font-normal text-[var(--text-primary)]">
                    {item.title} — {item.category}
                  </h3>
                  <p className="text-[var(--type-body-size)] leading-[1.6] text-[var(--text-secondary)]">
                    {item.summary}
                  </p>
                </article>
              ))}
            </div>

            <div className="flex flex-col gap-4 border-t border-[var(--border-subtle)] pt-6">
              <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-[var(--text-muted)] uppercase">
                Additional Design Work
              </p>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {designSection.additionalWork.map((work) => (
                  <div
                    key={work.title}
                    className="flex flex-col gap-1.5 rounded-[var(--radius-stage)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
                  >
                    <h3 className="text-base font-medium text-[var(--text-primary)]">
                      {work.title}
                    </h3>
                    <p className="text-sm leading-[1.5] text-[var(--text-secondary)]">
                      {work.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        {/* Section 05: Experience */}
        <section
          id="experience"
          aria-labelledby="experience-heading"
          className="border-t border-[var(--border-subtle)]"
        >
          <motion.div
            {...revealProps}
            className="mx-auto flex w-full max-w-[var(--container-max)] flex-col gap-8 px-5 py-14 sm:px-8 sm:py-[72px] lg:px-10 lg:py-24"
          >
            <div className="flex flex-col gap-2.5">
              <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-[var(--text-muted)] uppercase">
                05 / Experience
              </p>
              <h2
                id="experience-heading"
                className="font-[family-name:var(--font-display)] text-[clamp(1.625rem,3vw,2.25rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[var(--text-primary)]"
              >
                Experience
              </h2>
            </div>

            <ul className="border-t border-[var(--border-subtle)]">
              {experience.map((row) => (
                <li
                  key={`${row.period}-${row.role}`}
                  className="grid grid-cols-1 gap-2 border-b border-[var(--border-subtle)] py-5 md:grid-cols-[190px_1fr_1fr] md:items-start md:gap-6 lg:grid-cols-[240px_1fr_1fr]"
                >
                  <span className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-[var(--text-muted)] tabular-nums uppercase">
                    {row.period}
                  </span>
                  <div className="flex flex-col gap-1">
                    <span className="text-[17px] leading-[1.35] font-medium text-[var(--text-primary)]">
                      {row.role}
                    </span>
                    <span className="text-sm text-[var(--accent)]">
                      {row.organization}
                    </span>
                  </div>
                  <p className="text-[15px] leading-[1.55] text-[var(--text-secondary)]">
                    {row.notes}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>
        </section>

        {/* Section 06: Certificates */}
        <section
          id="certificates"
          aria-labelledby="certificates-heading"
          className="border-t border-[var(--border-subtle)]"
        >
          <motion.div
            {...revealProps}
            className="mx-auto flex w-full max-w-[var(--container-max)] flex-col gap-8 px-5 py-14 sm:px-8 sm:py-[72px] lg:px-10 lg:py-24"
          >
            <div className="flex flex-col gap-2.5">
              <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-[var(--text-muted)] uppercase">
                06 / Credentials &amp; Workshops
              </p>
              <h2
                id="certificates-heading"
                className="font-[family-name:var(--font-display)] text-[clamp(1.625rem,3vw,2.25rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[var(--text-primary)]"
              >
                Certificates
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {certificates.map((cert) => (
                <article
                  key={cert.title}
                  className="flex flex-col gap-2 rounded-[var(--radius-stage)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
                >
                  <span
                    className={`font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] tabular-nums uppercase ${
                      cert.isGrouped
                        ? "text-[var(--accent)]"
                        : "text-[var(--text-muted)]"
                    }`}
                  >
                    {String(cert.priority).padStart(2, "0")}
                  </span>
                  <h3 className="text-[17px] leading-[1.35] font-medium text-[var(--text-primary)]">
                    {cert.title}
                  </h3>
                  <p className="text-sm leading-[1.55] text-[var(--text-secondary)]">
                    {cert.courses
                      ? cert.courses.join(" · ")
                      : [cert.issuerOrContext, cert.date]
                          .filter(Boolean)
                          .join(" · ")}
                  </p>
                </article>
              ))}
            </div>
          </motion.div>
        </section>
      </main>

      {/* Section 07: Contact & Footer with ParticleWordmark */}
      <footer
        id="contact"
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]"
      >
        <div className="mx-auto flex w-full max-w-[var(--container-max)] flex-col gap-10 px-5 pt-14 pb-8 sm:px-8 sm:pt-[72px] lg:px-10 lg:pt-24 lg:pb-10">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div className="flex max-w-[34rem] flex-col gap-3">
              <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-[var(--text-muted)] uppercase">
                07 / Contact &amp; Links
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.625rem,3vw,2.25rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[var(--text-primary)]">
                Let’s build something purposeful.
              </h2>
              <p className="text-[var(--type-body-size)] leading-[1.6] text-[var(--text-secondary)]">
                {identity.location}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {links.github && (
                <a
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-control)] border border-[var(--border-control)] px-4.5 font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.06em] text-[var(--text-primary)] uppercase transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <span>GitHub</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}
              {links.linkedin && (
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-control)] border border-[var(--border-control)] px-4.5 font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.06em] text-[var(--text-primary)] uppercase transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <span>LinkedIn</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}
              {links.resume && (
                <a
                  href={links.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-control)] border border-[var(--border-control)] px-4.5 font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.06em] text-[var(--text-primary)] uppercase transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <span>Resume</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </div>

          <div className="border-t border-[var(--border-subtle)] pt-8 pb-2">
            <ParticleWordmark text={identity.handle} />
          </div>

          <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-5 sm:flex-row sm:items-center">
            <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.08em] text-[var(--text-muted)] uppercase">
              {identity.name} · {identity.role}
            </p>
            <a
              href="#top"
              aria-label="Back to top"
              className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[var(--border-control)] font-[family-name:var(--font-mono)] text-sm text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
