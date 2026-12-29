"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { SiLeetcode, SiCodeforces, SiCodechef } from "react-icons/si";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiMail,
  FiFileText,
} from "react-icons/fi";
import { ContactPage } from "@/components/ContactUS";
import OpenResume from "@/components/OpenResume";
import { AmbientGrid } from "@/components/AmbientGrid";
import { SpotlightCard } from "@/components/SpotlightCard";
import {
  EASE_OUT_EXPO,
  Reveal,
  SectionHeading,
} from "@/components/MotionPrimitives";
import {
  CODING_PROFILES,
  EXPERIENCE,
  FEATURED_PROJECTS,
  PROFILE_LINKS,
  SKILL_CATEGORIES,
} from "@/constants";

const PROFILE_ICONS: Record<string, React.ReactNode> = {
  leetcode: <SiLeetcode size={19} />,
  codeforces: <SiCodeforces size={19} />,
  codechef: <SiCodechef size={19} />,
  github: <FaGithub size={19} />,
  linkedin: <FaLinkedinIn size={19} />,
};

export default function Home() {
  const primaryProfiles = CODING_PROFILES.filter((p) => p.primary);

  return (
    <main className="bg-[#050507] text-white">
      {/* Hero / Introduction */}
      <section className="relative w-full overflow-hidden">
        <AmbientGrid />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_50%_0%,rgba(59,130,246,0.12),transparent_70%)]"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 sm:py-32">
          <div className="grid md:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="md:col-span-7 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
              >
                <div className="inline-flex items-center gap-2.5 px-3 py-1 mb-5 rounded-full border border-white/[0.1] bg-white/[0.03] backdrop-blur-sm text-xs font-medium text-gray-300">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                  </span>
                  <span>SDE @ Tata 1mg</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08] bg-gradient-to-b from-white via-white to-gray-400 bg-clip-text text-transparent">
                  Bhavya Kashmira
                </h1>
                <p className="mt-3 text-lg sm:text-xl font-medium text-blue-400/90 tracking-tight">
                  Software Engineer | Full Stack Developer
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
                className="space-y-3.5 text-sm sm:text-base leading-relaxed text-gray-400 max-w-xl"
              >
                <p className="text-gray-300">
                  I&apos;m a Software Engineer passionate about building scalable
                  applications and solving complex engineering problems. I work
                  across backend and frontend systems, with experience in
                  Python, JavaScript, React, Next.js, Sanic, and Ruby on Rails.
                </p>
                <p>
                  Currently at Tata 1mg, working on production systems, backend
                  services, and engineering solutions that improve reliability
                  and developer workflows.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: EASE_OUT_EXPO }}
                className="flex flex-wrap items-center gap-3 pt-2"
              >
                <motion.a
                  whileTap={{ scale: 0.98 }}
                  href="#projects"
                  className="group inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#050507] bg-white hover:bg-gray-200 rounded-lg transition-colors"
                >
                  <span>View My Work</span>
                  <FiArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </motion.a>
                <OpenResume label="Resume" variant="secondary" />
                <motion.a
                  whileTap={{ scale: 0.98 }}
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-gray-300 hover:text-white bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.1] hover:border-white/[0.2] rounded-lg transition-all"
                >
                  <span>Let&apos;s Connect</span>
                </motion.a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.24, ease: EASE_OUT_EXPO }}
                className="flex items-center gap-5 pt-3"
              >
                {[
                  {
                    href: PROFILE_LINKS.github,
                    label: "GitHub",
                    icon: <FaGithub size={19} />,
                    external: true,
                  },
                  {
                    href: PROFILE_LINKS.linkedin,
                    label: "LinkedIn",
                    icon: <FaLinkedinIn size={19} />,
                    external: true,
                  },
                  {
                    href: PROFILE_LINKS.email,
                    label: "Email",
                    icon: <FiMail size={19} />,
                    external: false,
                  },
                  {
                    href: PROFILE_LINKS.twitter,
                    label: "X",
                    icon: <FaXTwitter size={18} />,
                    external: true,
                  },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    {...(social.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    aria-label={social.label}
                    className="text-gray-500 hover:text-white transition-colors duration-200"
                  >
                    {social.icon}
                  </a>
                ))}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.14, ease: EASE_OUT_EXPO }}
              className="md:col-span-5 flex justify-center md:justify-end"
            >
              <div className="group relative p-3">
                {/* Minimal architectural corner ticks */}
                <span className="pointer-events-none absolute top-0 left-0 h-5 w-5 border-t border-l border-white/25 transition-colors duration-300 group-hover:border-blue-400/70" />
                <span className="pointer-events-none absolute top-0 right-0 h-5 w-5 border-t border-r border-white/25 transition-colors duration-300 group-hover:border-blue-400/70" />
                <span className="pointer-events-none absolute bottom-0 left-0 h-5 w-5 border-b border-l border-white/25 transition-colors duration-300 group-hover:border-blue-400/70" />
                <span className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 border-b border-r border-white/25 transition-colors duration-300 group-hover:border-blue-400/70" />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 rounded-2xl bg-gradient-to-b from-blue-500/20 to-indigo-500/10 blur-2xl opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                />
                <div className="relative overflow-hidden rounded-xl border border-white/[0.12] bg-[#0a0a0d]">
                  <Image
                    src="/profile.jpg"
                    className="h-[300px] w-[300px] sm:h-[320px] sm:w-[320px] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    height={320}
                    width={320}
                    alt="Bhavya Kashmira"
                    priority
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Me */}
      <section
        id="about"
        className="relative py-24 border-t border-white/[0.06] scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-6">
          <Reveal className="grid md:grid-cols-12 gap-8 md:gap-12">
            <div className="md:col-span-4">
              <SectionHeading index="01" eyebrow="About" title="About Me" />
            </div>
            <div className="md:col-span-8 space-y-4 text-sm sm:text-base leading-relaxed text-gray-400 max-w-3xl md:pt-8">
              <p className="text-gray-200 text-base sm:text-lg leading-relaxed">
                I&apos;m a Software Engineer interested in understanding how
                software works beyond the surface level.
              </p>
              <p>
                My experience spans full-stack development, backend
                architecture, API design, database management, and production
                systems. At Tata 1mg, I&apos;ve worked on modernising legacy
                applications, building backend services, and improving internal
                engineering workflows.
              </p>
              <p>
                I enjoy exploring different technologies, understanding system
                design, and building applications that solve meaningful
                problems.
              </p>
              <p>
                Beyond work, I&apos;m interested in competitive programming,
                system design, and continuously strengthening my computer
                science fundamentals.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Professional Experience */}
      <section
        id="experience"
        className="py-24 border-t border-white/[0.06] scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-6">
          <Reveal className="mb-12">
            <SectionHeading
              index="02"
              eyebrow="Career"
              title="Professional Experience"
            />
          </Reveal>

          <div className="space-y-6">
            {EXPERIENCE.map((item) => (
              <Reveal key={item.id} delay={0.05}>
                <SpotlightCard className="p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-5 border-b border-white/[0.06]">
                    <div>
                      <h3 className="text-xl font-semibold text-white tracking-tight">
                        {item.role}{" "}
                        <span className="text-gray-500 font-normal">–</span>{" "}
                        <span className="text-blue-400">{item.company}</span>
                      </h3>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-gray-400 bg-white/[0.04] border border-white/[0.08] px-3 py-1 rounded-full w-fit">
                      {item.period}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3 text-gray-300 text-sm sm:text-base leading-relaxed">
                    {item.highlights.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span className="mt-2.5 h-1 w-1 rounded-full bg-blue-400 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-5 border-t border-white/[0.06] flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium text-gray-500 mr-1">
                      Technology
                    </span>
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs text-gray-300 bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section
        id="projects"
        className="py-24 border-t border-white/[0.06] scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-6">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <SectionHeading
              index="03"
              eyebrow="Selected Work"
              title="Featured Projects"
              description="Systems and platforms focused on architecture, backend reliability, and real-world engineering ownership."
            />
            <Link
              href="/project"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-gray-300 hover:text-white transition-colors shrink-0"
            >
              <span>View all projects</span>
              <FiArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-5">
            {FEATURED_PROJECTS.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.06} className="h-full">
                <SpotlightCard className="flex flex-col h-full p-6">
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="text-xs font-mono tabular-nums text-blue-400/90">
                      {project.number}
                    </span>
                    <span
                      className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${
                        project.isProfessional
                          ? "text-blue-300 bg-blue-500/10 border-blue-500/25"
                          : "text-gray-300 bg-white/[0.04] border-white/[0.08]"
                      }`}
                    >
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-white leading-snug tracking-tight">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-400 leading-relaxed">
                    {project.summary}
                  </p>

                  <ul className="mt-4 space-y-2 text-xs sm:text-sm text-gray-300/90 flex-1">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2.5">
                        <span className="mt-2 h-1 w-1 rounded-full bg-blue-400/70 shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 pt-4 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] text-gray-400 bg-white/[0.03] border border-white/[0.08] px-2 py-0.5 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12}>
            <p className="mt-6 text-xs text-gray-500">
              Internal platform descriptions are presented as high-level
              architectural overviews without proprietary implementation
              details.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Technical Skills */}
      <section
        id="skills"
        className="py-24 border-t border-white/[0.06] scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-6">
          <Reveal className="mb-12">
            <SectionHeading
              index="04"
              eyebrow="Stack"
              title="Technical Skills"
              description="Core languages, frameworks, databases, and operational tools I work with in production."
            />
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SKILL_CATEGORIES.map((group, index) => (
              <Reveal key={group.category} delay={index * 0.05} className="h-full">
                <SpotlightCard className="p-6 h-full">
                  <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-gray-400 mb-4">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs sm:text-sm text-gray-200 bg-white/[0.04] border border-white/[0.08] px-3 py-1.5 rounded-lg transition-colors hover:border-blue-400/30 hover:text-white"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Competitive Programming & Profiles */}
      <section
        id="profiles"
        className="py-24 border-t border-white/[0.06] scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-6">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <SectionHeading
              index="05"
              eyebrow="Problem Solving & Links"
              title="Competitive Programming & Profiles"
            />
            <Link
              href="/profiles"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-gray-300 hover:text-white transition-colors shrink-0"
            >
              <span>View all profiles</span>
              <FiArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {primaryProfiles.map((profile, index) => (
              <Reveal key={profile.id} delay={index * 0.04}>
                <a
                  href={profile.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full"
                >
                  <SpotlightCard className="p-5 h-full">
                    <div className="flex items-center justify-between text-gray-300 group-hover:text-blue-400 transition-colors mb-4">
                      {PROFILE_ICONS[profile.id]}
                      <FiArrowUpRight
                        size={15}
                        className="text-gray-600 transition-all group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                    <h3 className="text-sm font-semibold text-white">
                      {profile.title}
                    </h3>
                    <p className="text-xs font-mono text-gray-500 mt-1 truncate">
                      {profile.handle}
                    </p>
                  </SpotlightCard>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Resume Callout */}
      <section
        id="resume"
        className="py-16 border-t border-white/[0.06] scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-6">
          <Reveal>
            <SpotlightCard
              spotlightColor="rgba(59, 130, 246, 0.14)"
              className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 shrink-0">
                  <FiFileText size={21} />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-white tracking-tight">
                    Resume
                  </h2>
                  <p className="text-sm text-gray-400 mt-1 max-w-lg">
                    One-page overview of my experience at Tata 1mg, engineering
                    projects, and technical stack.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <OpenResume
                  label="Download Resume"
                  download
                  variant="primary"
                />
                <OpenResume label="View PDF" variant="secondary" />
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>

      <ContactPage />
    </main>
  );
}
