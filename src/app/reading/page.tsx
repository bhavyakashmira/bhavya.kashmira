import type { Metadata } from "next";
import { ContactPage } from "@/components/ContactUS";
import { ReadingSection } from "@/components/ReadingSection";

export const metadata: Metadata = {
  title: "Reading (2026) | Bhavya Kashmira",
  description:
    "Books, university courses, systems guides, and research papers I read and studied in 2026.",
};

export default function ReadingPage() {
  return (
    <main className="bg-[#050507] text-white">
      <ReadingSection />
      <ContactPage />
    </main>
  );
}
