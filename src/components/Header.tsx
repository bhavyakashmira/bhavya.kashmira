"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const tabs = [
  { id: "", href: "/", label: "Home" },
  { id: "project", href: "/project", label: "Projects" },
  { id: "profiles", href: "/profiles", label: "Profiles" },
  { id: "reading", href: "/reading", label: "Reading" },
  { id: "whitepapers", href: "/whitepapers", label: "Whitepapers" },
];

const SimpleTabs = () => {
  const pathname = usePathname();
  const activeTab = pathname === "/" ? "" : pathname.split("/")[1] ?? "";

  return (
    <nav
      aria-label="Primary navigation"
      className="flex items-center gap-0.5 rounded-full border border-white/[0.08] bg-white/[0.03] p-1"
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <Link
            key={tab.id}
            href={tab.href}
            className={`relative px-2.5 sm:px-4 py-1.5 text-xs sm:text-sm font-medium transition-colors rounded-full whitespace-nowrap ${
              isActive ? "text-white" : "text-gray-400 hover:text-gray-200"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="activeNavPill"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute inset-0 rounded-full bg-white/[0.1] border border-white/[0.1] shadow-[0_0_20px_rgba(59,130,246,0.12)]"
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};

export default SimpleTabs;
