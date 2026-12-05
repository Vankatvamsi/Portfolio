import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { EDUCATION } from "../data/portfolioData";

export default function Education() {
  return (
    <section id="education" className="py-20 sm:py-24 border-t border-[#E7E5E4]/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Education"
          title="Academic journey"
          description="Building a rigorous engineering foundation in cybersecurity, algorithms, and software systems."
        />

        <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-[11px] sm:before:left-[15px] before:top-3 before:bottom-3 before:w-px before:bg-[#E7E5E4]">
          {EDUCATION.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="relative"
            >
              {/* Timeline Node */}
              <span
                aria-hidden="true"
                className={`absolute -left-6 sm:-left-8 top-6 flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center rounded-full border ${
                  item.current
                    ? "border-[#EA580C] bg-[#FFF7ED] text-[#EA580C]"
                    : "border-[#E7E5E4] bg-white text-[#71717A]"
                }`}
              >
                <GraduationCap className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </span>

              <div className="rounded-2xl border border-[#E7E5E4] bg-white p-6 sm:p-7 shadow-[0_2px_12px_rgba(24,24,27,0.02)] transition-all hover:border-[#EA580C]/35">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-lg sm:text-xl font-bold text-[#18181B]">
                        {item.degree}
                      </h3>
                      {item.current && (
                        <span className="rounded-full bg-[#FFF7ED] border border-[#FED7AA] px-2.5 py-0.5 text-[11px] font-semibold text-[#C2410C]">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-base font-medium text-[#3F3F46]">
                      {item.institution}
                    </p>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1">
                    <span className="font-mono text-xs font-medium text-[#52525B] bg-[#FAF9F6] border border-[#E7E5E4] rounded-lg px-2.5 py-1">
                      {item.period}
                    </span>
                    {item.highlight && (
                      <span className="font-mono text-xs font-bold text-[#EA580C]">
                        {item.highlight}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-1.5 text-sm text-[#71717A]">
                  <MapPin className="h-4 w-4 text-[#EA580C]" />
                  <span>{item.location}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
