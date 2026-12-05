import { motion } from "framer-motion";

export default function SectionHeader({ eyebrow, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="max-w-2xl mb-12"
    >
      <div className="inline-flex items-center gap-2 mb-3">
        <span className="h-px w-6 bg-[#EA580C]" aria-hidden="true" />
        <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#EA580C]">
          {eyebrow}
        </span>
      </div>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#18181B]">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base sm:text-lg text-[#52525B] leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
