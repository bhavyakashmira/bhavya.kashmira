"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { FiMail, FiDownload, FiCopy, FiCheck } from "react-icons/fi";
import { PROFILE_LINKS } from "@/constants";
import { Reveal } from "@/components/MotionPrimitives";

export function ContactPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_LINKS.emailDisplay);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  };

  return (
    <footer
      id="contact"
      className="relative w-full overflow-hidden bg-[#050507] border-t border-white/[0.06] scroll-mt-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-[radial-gradient(ellipse_50%_60%_at_50%_0%,rgba(59,130,246,0.1),transparent_75%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-24">
        <Reveal className="max-w-2xl mx-auto text-center">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-400/90 mb-3">
            Contact
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
            Let&apos;s Build Something Interesting.
          </h2>
          <p className="mt-4 text-gray-400 leading-relaxed text-sm sm:text-base">
            I&apos;m always open to connecting with engineers, exploring
            interesting ideas, discussing software architecture, and discovering
            new opportunities.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <motion.a
              whileTap={{ scale: 0.98 }}
              href={PROFILE_LINKS.email}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#050507] bg-white hover:bg-gray-200 rounded-lg transition-colors"
            >
              <FiMail size={16} />
              <span>Email</span>
            </motion.a>
            <motion.a
              whileTap={{ scale: 0.98 }}
              href={PROFILE_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-gray-200 bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.1] hover:border-white/[0.2] rounded-lg transition-all"
            >
              <FaLinkedinIn size={15} />
              <span>LinkedIn</span>
            </motion.a>
            <motion.a
              whileTap={{ scale: 0.98 }}
              href={PROFILE_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-gray-200 bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.1] hover:border-white/[0.2] rounded-lg transition-all"
            >
              <FaGithub size={15} />
              <span>GitHub</span>
            </motion.a>
            <motion.a
              whileTap={{ scale: 0.98 }}
              href={PROFILE_LINKS.resume}
              target="_blank"
              rel="noopener noreferrer"
              download="Bhavya_Kashmira_Resume.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-blue-300 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 hover:border-blue-500/50 rounded-lg transition-all"
            >
              <FiDownload size={15} />
              <span>Download Resume</span>
            </motion.a>
          </div>

          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.02] px-3.5 py-1.5 text-xs font-mono text-gray-400 transition-colors hover:border-white/[0.18] hover:text-gray-200"
            >
              <span>{PROFILE_LINKS.emailDisplay}</span>
              <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                  <motion.span
                    key="copied"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.15 }}
                    className="inline-flex items-center gap-1 text-emerald-400"
                  >
                    <FiCheck size={12} />
                    Copied
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.15 }}
                    className="inline-flex items-center text-gray-500"
                  >
                    <FiCopy size={12} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </Reveal>

        <p className="mt-20 pt-8 border-t border-white/[0.06] text-center text-xs text-gray-600">
          &copy; {new Date().getFullYear()} Bhavya Kashmira.
        </p>
      </div>
    </footer>
  );
}
