import { motion } from "framer-motion";
import { GraduationCap, Award, Calendar, Building2 } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { ABOUT_CONTENT } from "../data/portfolioData";

const HIGHLIGHT_ICONS = [GraduationCap, Building2, Award, Calendar];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24 border-t border-[#E7E5E4]/80 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Engineering with curiosity and discipline"
          description={ABOUT_CONTENT.intro}
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-5 text-base sm:text-[17px] leading-relaxed text-[#3F3F46]"
          >
            {ABOUT_CONTENT.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}

            <div className="pt-2 flex flex-wrap gap-2.5">
              {[
                "Cybersecurity",
                "Software Engineering",
                "Machine Learning",
                "Backend Systems",
                "Algorithms & Problem Solving",
              ].map((focus) => (
                <span
                  key={focus}
                  className="inline-flex items-center rounded-lg border border-[#E7E5E4] bg-[#FAF9F6] px-3 py-1.5 text-xs font-medium text-[#3F3F46]"
                >
                  {focus}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Academic Highlights Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {ABOUT_CONTENT.academicHighlights.map((item, index) => {
              const Icon = HIGHLIGHT_ICONS[index % HIGHLIGHT_ICONS.length];
              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-[#E7E5E4] bg-[#FAF9F6] p-5 transition-all duration-200 hover:border-[#EA580C]/40 hover:bg-white hover:shadow-sm"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C] border border-[#FED7AA]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <p className="mt-4 text-xs font-medium uppercase tracking-wider text-[#71717A]">
                    {item.label}
                  </p>
                  <p className="mt-1 text-lg font-bold text-[#18181B]">
                    {item.value}
                  </p>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
