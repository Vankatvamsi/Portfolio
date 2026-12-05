import { motion } from "framer-motion";
import { Code2, Globe, Database, Cpu } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { SKILL_CATEGORIES } from "../data/portfolioData";

const CATEGORY_ICONS = {
  programming: Code2,
  "web-development": Globe,
  "data-and-tools": Database,
  "core-knowledge": Cpu,
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24 border-t border-[#E7E5E4]/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Tools & technologies I work with"
          description="A focused foundation across programming languages, web development, data workflows, and core computer science."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="group rounded-2xl border border-[#E7E5E4] bg-white p-6 sm:p-7 shadow-[0_2px_12px_rgba(24,24,27,0.02)] transition-all duration-200 hover:border-[#EA580C]/40 hover:shadow-[0_12px_30px_-12px_rgba(24,24,27,0.08)]"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C] border border-[#FED7AA] transition-colors group-hover:bg-[#EA580C] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#18181B]">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#52525B]">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center rounded-xl border border-[#E7E5E4] bg-[#FAF9F6] px-3.5 py-2 text-sm font-medium text-[#18181B] transition-colors group-hover:border-[#FED7AA]/80"
                    >
                      <span
                        aria-hidden="true"
                        className="mr-2 h-1.5 w-1.5 rounded-full bg-[#EA580C]"
                      />
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
