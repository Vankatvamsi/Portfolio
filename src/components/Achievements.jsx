import { motion } from "framer-motion";
import { Trophy, Users } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { ACHIEVEMENTS } from "../data/portfolioData";

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="py-20 sm:py-24 border-t border-[#E7E5E4]/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Achievements & Leadership"
          title="Leading under real-world constraints"
          description="Collaborating, coordinating teams, and presenting technical solutions."
        />

        <div className="grid grid-cols-1 gap-6">
          {ACHIEVEMENTS.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45 }}
              className="relative overflow-hidden rounded-3xl border border-[#FED7AA] bg-gradient-to-br from-[#FFF7ED] via-white to-[#FAF9F6] p-7 sm:p-9 shadow-[0_12px_36px_-18px_rgba(234,88,12,0.2)]"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#EA580C] text-white shadow-md">
                  <Trophy className="h-7 w-7" />
                </div>

                <div className="flex-1">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#C2410C] border border-[#FED7AA]">
                    <Users className="h-3.5 w-3.5" />
                    {item.context}
                  </div>
                  <h3 className="mt-3 text-xl sm:text-2xl font-bold text-[#18181B]">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-base text-[#52525B] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
