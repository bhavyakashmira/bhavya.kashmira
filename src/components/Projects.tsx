"use client";

import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import { FEATURED_PROJECTS, PERSONAL_PROJECTS } from "@/constants";
import { SpotlightCard } from "@/components/SpotlightCard";
import { Reveal, SectionHeading } from "@/components/MotionPrimitives";

export function Projects() {
  return (
    <div className="bg-[#050507] text-white">
      <div className="max-w-6xl mx-auto px-6 py-16 sm:py-20 space-y-24">
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="Selected Work"
            title="Projects"
            description="Production systems, backend services, and full-stack platforms focused on architecture, scalability, and ownership."
          />
        </Reveal>

        <section className="space-y-6">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-white/[0.06] pb-4">
            <h2 className="text-lg font-semibold text-white tracking-tight">
              Featured Engineering Work
            </h2>
            <p className="text-xs text-gray-500">
              Internal platform details are kept high-level for public sharing.
            </p>
          </Reveal>

          <div className="space-y-5">
            {FEATURED_PROJECTS.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.06}>
                <SpotlightCard className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono tabular-nums text-blue-400">
                        {project.number}
                      </span>
                      <h3 className="text-xl font-semibold text-white tracking-tight">
                        {project.title}
                      </h3>
                    </div>
                    <span
                      className={`text-xs font-medium px-3 py-1 rounded-full border ${
                        project.isProfessional
                          ? "text-blue-300 bg-blue-500/10 border-blue-500/25"
                          : "text-gray-300 bg-white/[0.04] border-white/[0.08]"
                      }`}
                    >
                      {project.category}
                    </span>
                  </div>

                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-3xl">
                    {project.summary}
                  </p>

                  <ul className="mt-5 grid sm:grid-cols-2 gap-x-8 gap-y-2.5 text-sm text-gray-400">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2.5">
                        <span className="mt-2 h-1 w-1 rounded-full bg-blue-400/80 shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-5 border-t border-white/[0.06] flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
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
        </section>

        <section className="space-y-6">
          <Reveal className="border-b border-white/[0.06] pb-4">
            <h2 className="text-lg font-semibold text-white tracking-tight">
              Independent Personal Projects
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Self-directed full-stack applications with live deployments.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6">
            {PERSONAL_PROJECTS.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.06} className="h-full">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full"
                >
                  <SpotlightCard className="flex flex-col h-full">
                    <div className="relative h-56 w-full bg-[#0a0a0d] border-b border-white/[0.06] overflow-hidden">
                      <Image
                        src={project.thumbnail}
                        alt={project.title}
                        fill
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">
                          {project.title}
                        </h3>
                        <FiArrowUpRight
                          size={17}
                          className="text-gray-500 transition-all group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                        />
                      </div>
                      <p className="mt-2 text-sm text-gray-400 leading-relaxed flex-1">
                        {project.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="text-[11px] text-gray-400 bg-white/[0.03] border border-white/[0.08] px-2 py-0.5 rounded"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </SpotlightCard>
                </a>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
