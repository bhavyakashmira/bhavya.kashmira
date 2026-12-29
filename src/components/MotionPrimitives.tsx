"use client";

import {
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";

export const EASE_OUT_EXPO: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="h-px w-full origin-left bg-gradient-to-r from-blue-500/0 via-blue-400/75 to-indigo-400/80"
    />
  );
}

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  y = 18,
  className = "",
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div>
      <div className="mb-3 flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.18em]">
        <span className="font-mono tabular-nums text-blue-400/80">{index}</span>
        <span className="h-px w-5 bg-white/15" />
        <span className="text-gray-400">{eyebrow}</span>
      </div>
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
        {title}
      </h2>
      {description && (
        <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-gray-400">
          {description}
        </p>
      )}
    </div>
  );
}
