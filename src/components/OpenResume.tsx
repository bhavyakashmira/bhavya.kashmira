"use client";

import { FiDownload, FiExternalLink } from "react-icons/fi";
import { PROFILE_LINKS } from "@/constants";

interface OpenResumeProps {
  label?: string;
  download?: boolean;
  variant?: "primary" | "secondary";
  className?: string;
}

function OpenResume({
  label = "Resume",
  download = false,
  variant = "secondary",
  className = "",
}: OpenResumeProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg transition-all";
  const variantStyles =
    variant === "primary"
      ? "text-[#050507] bg-white hover:bg-gray-200 border border-white"
      : "text-blue-300 bg-blue-500/10 border border-blue-500/25 hover:bg-blue-500/20 hover:border-blue-500/45";

  return (
    <a
      href={PROFILE_LINKS.resume}
      target="_blank"
      rel="noopener noreferrer"
      {...(download ? { download: "Bhavya_Kashmira_Resume.pdf" } : {})}
      className={`${baseStyles} ${variantStyles} ${className}`.trim()}
    >
      {download ? <FiDownload size={15} /> : <FiExternalLink size={15} />}
      <span>{label}</span>
    </a>
  );
}

export default OpenResume;
