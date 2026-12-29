"use client";

import { FaMedium, FaLinkedinIn, FaGithub } from "react-icons/fa6";
import { SiLeetcode, SiCodechef, SiCodeforces } from "react-icons/si";
import { FiArrowUpRight } from "react-icons/fi";
import { CODING_PROFILES } from "@/constants";
import { SpotlightCard } from "@/components/SpotlightCard";
import { Reveal, SectionHeading } from "@/components/MotionPrimitives";

const PROFILE_ICONS: Record<string, React.ReactNode> = {
  leetcode: <SiLeetcode size={24} />,
  codeforces: <SiCodeforces size={24} />,
  codechef: <SiCodechef size={24} />,
  github: <FaGithub size={24} />,
  linkedin: <FaLinkedinIn size={24} />,
  medium: <FaMedium size={24} />,
};

export function Profiles() {
  return (
    <div className="bg-[#050507] text-white">
      <div className="max-w-6xl mx-auto px-6 py-16 sm:py-20">
        <Reveal className="mb-12">
          <SectionHeading
            index="01"
            eyebrow="Competitive Programming & Links"
            title="Profiles"
            description="Where I practice algorithmic problem solving, publish code, and connect with other engineers."
          />
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CODING_PROFILES.map((profile, index) => (
            <Reveal key={profile.id} delay={index * 0.05} className="h-full">
              <a
                href={profile.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full"
              >
                <SpotlightCard className="p-6 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div className="p-3 rounded-lg bg-white/[0.04] border border-white/[0.08] text-gray-200 group-hover:text-blue-400 group-hover:border-blue-500/30 transition-colors">
                        {PROFILE_ICONS[profile.id]}
                      </div>
                      <FiArrowUpRight
                        size={17}
                        className="text-gray-600 transition-all group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 mt-1"
                      />
                    </div>
                    <h2 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">
                      {profile.title}
                    </h2>
                    <p className="text-xs font-mono text-gray-500 mt-1">
                      {profile.handle}
                    </p>
                    <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                      {profile.description}
                    </p>
                  </div>
                </SpotlightCard>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
