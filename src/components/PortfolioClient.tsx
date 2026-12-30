"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Github,
  Mail,
  Moon,
  Sun,
  Terminal,
} from "lucide-react";
import { PORTFOLIO_DATA, type Locale } from "@/data/portfolio";
import SimDiffArmWidget from "@/components/SimDiffArmWidget";
import SystemDataflowDiagram from "@/components/SystemDataflowDiagram";

export default function PortfolioClient() {
  const [locale, setLocale] = useState<Locale>("en");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [expandedProjects, setExpandedProjects] = useState<
    Record<string, boolean>
  >({
    lerua: false,
    simdiff: false,
  });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copy = PORTFOLIO_DATA[locale];

  useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  }, [locale]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const toggleProject = (id: string) => {
    setExpandedProjects((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("spockstan@gmail.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.location.href = "mailto:spockstan@gmail.com";
    }
  };

  return (
    <div id="top" className="min-h-screen bg-lab-bg text-lab-fg">
      {/* Top Instrument Navigation Bar */}
      <header className="sticky top-0 z-50 border-b border-lab-border bg-lab-bg/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="flex items-center gap-2 font-mono text-xs sm:text-sm font-semibold tracking-wider text-lab-fg hover:text-lab-ref transition-colors"
          >
            <span className="text-lab-ghost">[+]</span>
            <span>TIAN YE</span>
            <span className="hidden lg:inline-block text-[11px] font-normal text-lab-muted pl-1 border-l border-lab-border">
              maxytian.xyz
            </span>
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-6 text-xs font-mono text-lab-muted"
          >
            <a
              href="#projects"
              className="hover:text-lab-fg transition-colors"
            >
              {copy.nav.projects}
            </a>
            <a
              href="#experience"
              className="hover:text-lab-fg transition-colors"
            >
              {copy.nav.experience}
            </a>
            <a
              href="#research"
              className="hover:text-lab-fg transition-colors"
            >
              {copy.nav.research}
            </a>
            <a href="#contact" className="hover:text-lab-fg transition-colors">
              {copy.nav.contact}
            </a>
          </nav>

          {/* Language & Theme Controls */}
          <div className="flex items-center gap-2">
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded-md border border-lab-border bg-lab-surface/70 p-0.5 font-mono text-[11px]"
            >
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`px-2 py-1 rounded transition-colors ${
                  locale === "en"
                    ? "bg-lab-card text-lab-fg font-semibold shadow-sm"
                    : "text-lab-muted hover:text-lab-fg"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLocale("zh")}
                className={`px-2 py-1 rounded transition-colors ${
                  locale === "zh"
                    ? "bg-lab-card text-lab-fg font-semibold shadow-sm"
                    : "text-lab-muted hover:text-lab-fg"
                }`}
              >
                中文
              </button>
            </div>

            <button
              type="button"
              onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
              title={
                theme === "light" ? copy.nav.themeDark : copy.nav.themeLight
              }
              aria-label={
                theme === "light" ? copy.nav.themeDark : copy.nav.themeLight
              }
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-lab-border bg-lab-card hover:border-lab-border-strong text-xs font-mono text-lab-secondary hover:text-lab-fg transition-colors"
            >
              {theme === "light" ? <Moon size={13} /> : <Sun size={13} />}
              <span className="hidden sm:inline text-[11px]">
                {theme === "light" ? copy.nav.themeLight : copy.nav.themeDark}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative border-b border-lab-border overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-lab-grid-fade"
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-start">
            {/* Left Identity & Positioning Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3.5">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-lab-border-strong bg-lab-surface shrink-0">
                  <Image
                    src="/avatar.jpg"
                    alt="Tian Ye avatar"
                    fill
                    sizes="48px"
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[11px] tracking-wider uppercase text-lab-ref truncate">
                    {copy.hero.kicker}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 mt-0.5">
                    <span className="text-sm font-semibold text-lab-fg">
                      {copy.hero.name}
                    </span>
                    <span className="text-xs font-mono text-lab-muted">
                      · {copy.hero.location}
                    </span>
                  </div>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.18] text-lab-fg">
                {copy.hero.headline}
              </h1>

              <p className="text-sm sm:text-[15px] leading-relaxed text-lab-secondary max-w-xl">
                {copy.hero.bio}
              </p>

              {/* Focus Pills */}
              <div className="flex flex-wrap gap-2">
                {copy.hero.focusTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md border border-lab-border bg-lab-card font-mono text-xs text-lab-secondary"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action CTAs */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-lab-fg text-lab-bg text-xs sm:text-[13px] font-mono font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
                >
                  <span>{copy.hero.primaryCta}</span>
                  <ArrowUpRight size={14} />
                </a>
                <a
                  href="https://github.com/maxytian"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-lab-border bg-lab-card hover:border-lab-border-strong text-xs sm:text-[13px] font-mono text-lab-fg transition-colors whitespace-nowrap"
                >
                  <Github size={14} />
                  <span>GitHub</span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-md text-xs sm:text-[13px] font-mono text-lab-muted hover:text-lab-fg transition-colors whitespace-nowrap"
                >
                  <span>{copy.hero.secondaryCta}</span>
                </a>
              </div>

              {/* Dieter Rams Instrument Spec Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-lab-border border border-lab-border rounded-lg overflow-hidden pt-0">
                {copy.hero.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="bg-lab-card px-3.5 py-2.5 space-y-0.5"
                  >
                    <div className="font-mono text-[10px] tracking-wider uppercase text-lab-muted">
                      {spec.label}
                    </div>
                    <div className="text-xs font-medium text-lab-fg">
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Interactive SimDiff Ghost-Arm Instrument */}
            <div className="lg:col-span-6">
              <SimDiffArmWidget copy={copy.widget} />
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 divide-y divide-lab-border">
        {/* 01 // Selected Systems (LeRUA & SimDiff) */}
        <section id="projects" className="py-16 sm:py-20 space-y-8">
          <SectionHeader
            code={copy.sections.projects.code}
            title={copy.sections.projects.title}
            subtitle={copy.sections.projects.subtitle}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {copy.projects.map((project) => {
              const isOpen = !!expandedProjects[project.id];
              const isRef = project.accent === "ref";
              const accentVar = isRef
                ? "var(--accent-ref)"
                : "var(--accent-ghost)";
              const accentSoftVar = isRef
                ? "var(--accent-ref-soft)"
                : "var(--accent-ghost-soft)";

              return (
                <article
                  key={project.id}
                  className="rounded-xl border border-lab-border bg-lab-card overflow-hidden flex flex-col"
                >
                  {/* Card Top Bar */}
                  <div className="px-5 py-3.5 border-b border-lab-border bg-lab-surface/55 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded"
                        style={{
                          backgroundColor: accentSoftVar,
                          color: accentVar,
                        }}
                      >
                        {project.code}
                      </span>
                      <span className="font-mono text-xs text-lab-muted truncate">
                        {project.status}
                      </span>
                    </div>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-lab-secondary hover:text-lab-fg transition-colors shrink-0"
                    >
                      <Github size={13} />
                      <span>{project.repoLabel}</span>
                      <ArrowUpRight size={12} />
                    </a>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 sm:p-6 space-y-5 flex-1">
                    <div className="space-y-1.5">
                      <h3 className="text-2xl font-semibold tracking-tight text-lab-fg">
                        {project.name}
                      </h3>
                      <p
                        className="text-xs sm:text-sm font-medium leading-snug"
                        style={{ color: accentVar }}
                      >
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed text-lab-secondary">
                      {project.summary}
                    </p>

                    {/* Verified Metrics 2x2 Readout */}
                    <div className="grid grid-cols-2 gap-2.5">
                      {project.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="rounded-lg border border-lab-border bg-lab-surface/45 px-3 py-2.5"
                        >
                          <div className="font-mono text-[10px] uppercase tracking-wider text-lab-muted">
                            {metric.label}
                          </div>
                          <div className="font-mono text-xs sm:text-sm font-semibold text-lab-fg tabular-nums mt-0.5">
                            {metric.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded bg-lab-surface border border-lab-border font-mono text-[11px] text-lab-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Expandable Technical Specification */}
                    <div className="pt-1 border-t border-lab-border">
                      <button
                        type="button"
                        onClick={() => toggleProject(project.id)}
                        className="w-full flex items-center justify-between py-2 text-xs font-mono font-medium text-lab-fg hover:text-lab-ref transition-colors"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <Terminal size={13} />
                          {isOpen
                            ? copy.projectUi.collapseSpec
                            : copy.projectUi.expandSpec}
                        </span>
                        {isOpen ? (
                          <ChevronUp size={15} />
                        ) : (
                          <ChevronDown size={15} />
                        )}
                      </button>

                      {isOpen && (
                        <div className="pt-3 pb-1 space-y-4 text-xs sm:text-[13px] leading-relaxed text-lab-secondary">
                          <div className="space-y-2">
                            <div className="font-mono text-[11px] uppercase tracking-wider text-lab-muted">
                              {copy.projectUi.architectureHighlights}
                            </div>
                            <ul className="space-y-2">
                              {project.highlights.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2.5"
                                >
                                  <span
                                    className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                                    style={{ backgroundColor: accentVar }}
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="rounded-lg border border-dashed border-lab-border-strong bg-lab-surface/40 p-3 space-y-1">
                            <div className="font-mono text-[10px] uppercase tracking-wider text-lab-muted">
                              {copy.projectUi.nextMilestone}
                            </div>
                            <p className="text-xs text-lab-secondary">
                              {project.roadmap}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Unified Architecture Topology Diagram */}
          <SystemDataflowDiagram
            locale={locale}
            label={copy.sections.architecture.label}
            caption={copy.sections.architecture.caption}
          />
        </section>

        {/* 02 // Experience */}
        <section id="experience" className="py-16 sm:py-20 space-y-8">
          <SectionHeader
            code={copy.sections.experience.code}
            title={copy.sections.experience.title}
            subtitle={copy.sections.experience.subtitle}
          />

          <div className="space-y-6">
            {copy.experience.map((exp) => (
              <div
                key={`${exp.company}-${exp.period}`}
                className="rounded-xl border border-lab-border bg-lab-card p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5"
              >
                <div className="md:col-span-4 space-y-1.5">
                  <div className="font-mono text-xs text-lab-ref font-medium">
                    {exp.period}
                  </div>
                  <h3 className="text-base font-semibold text-lab-fg">
                    {exp.company}
                  </h3>
                  <div className="text-xs text-lab-muted">{exp.location}</div>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded bg-lab-surface border border-lab-border font-mono text-[11px] text-lab-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-8 space-y-3">
                  <div>
                    <div className="text-base font-semibold text-lab-fg">
                      {exp.role}
                    </div>
                    <div className="text-xs font-mono text-lab-muted mt-0.5">
                      {exp.context}
                    </div>
                  </div>
                  <ul className="space-y-2 text-sm leading-relaxed text-lab-secondary">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="font-mono text-lab-muted select-none">
                          —
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 03 // Education & Research */}
        <section id="research" className="py-16 sm:py-20 space-y-8">
          <SectionHeader
            code={copy.sections.research.code}
            title={copy.sections.research.title}
            subtitle={copy.sections.research.subtitle}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Education Column */}
            <div className="lg:col-span-5 space-y-4">
              <div className="font-mono text-xs uppercase tracking-wider text-lab-muted">
                {copy.educationTitle}
              </div>
              {copy.education.map((edu) => (
                <div
                  key={`${edu.school}-${edu.period}`}
                  className="rounded-xl border border-lab-border bg-lab-card p-5 space-y-1.5"
                >
                  <div className="font-mono text-xs text-lab-ref">
                    {edu.period}
                  </div>
                  <h3 className="text-base font-semibold text-lab-fg">
                    {edu.school}
                  </h3>
                  <div className="text-sm font-medium text-lab-secondary">
                    {edu.degree}
                  </div>
                  {edu.lab && (
                    <p className="text-xs text-lab-muted leading-relaxed pt-0.5">
                      {edu.lab}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Publications & Research Column */}
            <div className="lg:col-span-7 space-y-4">
              <div className="font-mono text-xs uppercase tracking-wider text-lab-muted">
                {copy.publicationsTitle}
              </div>
              {copy.research.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-lab-border bg-lab-card p-5 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded"
                      style={{
                        backgroundColor: "var(--accent-ghost-soft)",
                        color: "var(--accent-ghost)",
                      }}
                    >
                      {item.badge}
                    </span>
                    <span className="font-mono text-xs text-lab-muted">
                      {item.period}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-lab-fg leading-snug">
                    {item.title}
                  </h3>
                  <div className="text-xs font-mono text-lab-secondary">
                    {item.venue}
                  </div>
                  <p className="text-sm text-lab-muted leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 04 // Technical Matrix */}
        <section id="stack" className="py-16 sm:py-20 space-y-8">
          <SectionHeader
            code={copy.sections.stack.code}
            title={copy.sections.stack.title}
            subtitle={copy.sections.stack.subtitle}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-lab-border border border-lab-border rounded-xl overflow-hidden">
            {copy.stack.map((group) => (
              <div
                key={group.code}
                className="bg-lab-card p-5 space-y-3.5"
              >
                <div className="flex items-center justify-between border-b border-lab-border pb-2.5">
                  <h3 className="text-sm font-semibold text-lab-fg">
                    {group.title}
                  </h3>
                  <span className="font-mono text-[11px] text-lab-muted">
                    {group.code}
                  </span>
                </div>
                <ul className="space-y-1.5 font-mono text-xs text-lab-secondary">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-lab-ref shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 05 // Contact */}
        <section id="contact" className="py-16 sm:py-20 space-y-8">
          <SectionHeader
            code={copy.sections.contact.code}
            title={copy.sections.contact.title}
            subtitle={copy.sections.contact.subtitle}
          />

          <div className="rounded-xl border border-lab-border bg-lab-card p-5 sm:p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-lab-secondary leading-relaxed max-w-2xl">
                {copy.contact.lead}
              </p>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-lab-border bg-lab-surface/70 hover:border-lab-border-strong font-mono text-xs text-lab-fg transition-colors shrink-0 w-fit"
              >
                {copiedEmail ? (
                  <Check size={13} className="text-lab-ok" />
                ) : (
                  <Copy size={13} />
                )}
                <span>
                  {copiedEmail ? copy.contact.copied : copy.contact.copyEmail}
                </span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {copy.contact.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noreferrer" : undefined}
                  className="group flex items-center justify-between p-4 rounded-lg border border-lab-border bg-lab-bg/60 hover:bg-lab-surface/80 hover:border-lab-border-strong transition-all"
                >
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] tracking-wider uppercase text-lab-muted flex items-center gap-1.5">
                      {link.external ? (
                        <Github size={11} />
                      ) : (
                        <Mail size={11} />
                      )}
                      <span>{link.label}</span>
                    </div>
                    <div className="font-mono text-xs text-lab-fg mt-1 truncate">
                      {link.handle}
                    </div>
                  </div>
                  <ArrowUpRight
                    size={15}
                    className="text-lab-muted group-hover:text-lab-fg group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 ml-2"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Instrument Footer */}
      <footer className="border-t border-lab-border bg-lab-surface/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[11px] text-lab-muted">
          <div>{copy.footer.builtWith}</div>
          <div>{copy.footer.status}</div>
        </div>
      </footer>
    </div>
  );
}

function SectionHeader({
  code,
  title,
  subtitle,
}: {
  code: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="space-y-2 max-w-3xl">
      <div className="flex items-center gap-3 font-mono text-xs tracking-wider uppercase text-lab-muted">
        <span className="text-lab-ghost">[+]</span>
        <span>{code}</span>
        <span className="h-px flex-1 max-w-[120px] bg-lab-border" />
      </div>
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-lab-fg">
        {title}
      </h2>
      <p className="text-sm leading-relaxed text-lab-muted">{subtitle}</p>
    </div>
  );
}
