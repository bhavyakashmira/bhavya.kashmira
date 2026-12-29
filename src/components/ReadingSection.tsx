"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { READING_LIST, type ReadingCategory } from "@/constants";
import { SpotlightCard } from "@/components/SpotlightCard";
import {
  EASE_OUT_EXPO,
  Reveal,
  SectionHeading,
} from "@/components/MotionPrimitives";

type FilterValue = "all" | ReadingCategory;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "book", label: "Books" },
  { value: "resource", label: "Courses & Resources" },
  { value: "paper", label: "Papers" },
];

export function ReadingSection() {
  const [filter, setFilter] = useState<FilterValue>("all");

  const books = READING_LIST.filter((i) => i.category === "book");
  const resources = READING_LIST.filter((i) => i.category === "resource");
  const papers = READING_LIST.filter((i) => i.category === "paper");

  const countFor = (value: FilterValue) =>
    value === "all"
      ? READING_LIST.length
      : READING_LIST.filter((i) => i.category === value).length;

  const showBooks = filter === "all" || filter === "book";
  const showResources = filter === "all" || filter === "resource";
  const showPapers = filter === "all" || filter === "paper";

  return (
    <section id="reading" className="bg-[#050507] text-white py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            index="01"
            eyebrow="2026 Bookshelf & Study"
            title="What I Read in 2026"
            description="Technical books, university coursework, systems guides, and foundational papers I read and studied in 2026."
          />

          <div
            role="tablist"
            aria-label="Filter reading list"
            className="inline-flex flex-wrap items-center gap-0.5 rounded-full border border-white/[0.08] bg-white/[0.03] p-1 w-fit shrink-0"
          >
            {FILTERS.map((item) => {
              const isActive = filter === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(item.value)}
                  className={`relative px-3 py-1.5 text-xs font-medium rounded-full transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-white"
                      : "text-gray-400 hover:text-gray-200"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="readingFilterPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-white/[0.1] border border-white/[0.1]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>{item.label}</span>
                    <span className="font-mono text-[10px] tabular-nums text-gray-500">
                      {countFor(item.value)}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
            className="space-y-14"
          >
            {/* Books — authentic 2:3 portrait covers */}
            {showBooks && (
              <div>
                {filter === "all" && (
                  <div className="mb-5 flex items-center justify-between">
                    <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-gray-400">
                      Books
                    </h3>
                    <span className="h-px flex-1 ml-4 bg-white/[0.06]" />
                  </div>
                )}

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                  {books.map((book) => (
                    <a
                      key={book.id}
                      href={book.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col"
                    >
                      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-lg border border-white/[0.1] bg-[#0e0e12] shadow-[0_12px_32px_-12px_rgba(0,0,0,0.8)] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-white/[0.25] group-hover:shadow-[0_18px_38px_-14px_rgba(59,130,246,0.22)]">
                        <Image
                          src={book.cover}
                          alt={`${book.title} by ${book.author}`}
                          fill
                          sizes="(max-width: 640px) 50vw, 25vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        {/* Subtle book spine shadow */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/45 via-black/15 to-transparent"
                        />
                        <div className="pointer-events-none absolute top-2 right-2 rounded-full bg-black/65 p-1.5 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                          <FiArrowUpRight size={13} />
                        </div>
                      </div>

                      <div className="mt-3 space-y-0.5">
                        <h4 className="text-sm font-medium leading-snug text-gray-100 group-hover:text-blue-400 transition-colors line-clamp-2">
                          {book.title}
                        </h4>
                        <p className="text-xs text-gray-500 truncate">
                          {book.author}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Courses & Learning Resources */}
            {showResources && (
              <div>
                {filter === "all" && (
                  <div className="mb-5 flex items-center justify-between">
                    <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-gray-400">
                      Courses &amp; Learning Resources
                    </h3>
                    <span className="h-px flex-1 ml-4 bg-white/[0.06]" />
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {resources.map((item) => (
                    <a
                      key={item.id}
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block h-full"
                    >
                      <SpotlightCard className="flex flex-col h-full">
                        <div
                          className={`relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.06] ${
                            item.imageBg ?? "bg-[#0a0a0d]"
                          }`}
                        >
                          <Image
                            src={item.cover}
                            alt={item.title}
                            fill
                            sizes="(max-width: 640px) 100vw, 33vw"
                            className={`transition-transform duration-500 group-hover:scale-[1.03] ${
                              item.imageFit === "contain"
                                ? "object-contain p-5"
                                : "object-cover"
                            }`}
                          />
                        </div>
                        <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h4 className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors leading-snug">
                                {item.title}
                              </h4>
                              <p className="text-xs text-gray-400 mt-0.5 truncate">
                                {item.author}
                              </p>
                            </div>
                            <FiArrowUpRight
                              size={15}
                              className="text-gray-600 shrink-0 mt-0.5 transition-all group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                          </div>
                          {item.meta && (
                            <span className="text-[11px] font-mono text-gray-500">
                              {item.meta}
                            </span>
                          )}
                        </div>
                      </SpotlightCard>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Research Papers — authentic 3:4 first-page PDF thumbnails */}
            {showPapers && (
              <div>
                {filter === "all" && (
                  <div className="mb-5 flex items-center justify-between">
                    <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-gray-400">
                      Research Papers
                    </h3>
                    <span className="h-px flex-1 ml-4 bg-white/[0.06]" />
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {papers.map((paper) => (
                    <SpotlightCard key={paper.id} className="p-4 sm:p-5">
                      <div className="flex gap-4 sm:gap-5 items-stretch">
                        <a
                          href={paper.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="relative aspect-[3/4] w-24 sm:w-28 shrink-0 overflow-hidden rounded-md border border-white/[0.12] bg-white shadow-[0_8px_24px_-8px_rgba(0,0,0,0.75)] transition-transform duration-300 group-hover:-translate-y-0.5"
                        >
                          <Image
                            src={paper.cover}
                            alt={`${paper.title} first page`}
                            fill
                            sizes="112px"
                            className="object-cover object-top"
                          />
                        </a>

                        <div className="flex flex-col justify-between min-w-0 flex-1 py-0.5">
                          <div>
                            {paper.meta && (
                              <span className="inline-block text-[11px] font-mono text-blue-400/90 mb-2">
                                {paper.meta}
                              </span>
                            )}
                            <h4 className="text-sm sm:text-base font-semibold text-white leading-snug">
                              {paper.title}
                            </h4>
                            <p className="text-xs text-gray-400 mt-1.5">
                              {paper.author}
                            </p>
                          </div>

                          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium">
                            <a
                              href={paper.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-gray-300 hover:text-white transition-colors"
                            >
                              <span>Read paper</span>
                              <FiArrowUpRight size={13} />
                            </a>
                            {paper.notesHref && (
                              <Link
                                href={paper.notesHref}
                                className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 transition-colors"
                              >
                                <span>My notes</span>
                                <FiArrowRight size={13} />
                              </Link>
                            )}
                          </div>
                        </div>
                      </div>
                    </SpotlightCard>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
