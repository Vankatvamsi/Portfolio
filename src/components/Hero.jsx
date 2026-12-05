import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  ShieldCheck,
  User,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { HERO_CONTENT, PERSONAL_INFO } from "../data/portfolioData";

export default function Hero({ onOpenResume, onPlaceholderLink }) {
  const [highlightIndex, setHighlightIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setHighlightIndex((prev) => (prev + 1) % HERO_CONTENT.highlights.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const handleSocialClick = (e, social) => {
    if (social.isPlaceholder) {
      e.preventDefault();
      onPlaceholderLink(
        `${social.label} profile link`,
        `Update PERSONAL_INFO.socials.${social.label.toLowerCase()}.url in src/data/portfolioData.js with your actual ${social.label} URL.`
      );
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28"
    >
      {/* Subtle Decorative Background Elements */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#F97316]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-72 w-72 rounded-full bg-[#FB923C]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Intro & CTAs */}
          <div className="lg:col-span-7">
            {/* Availability Indicator */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#FED7AA] bg-[#FFF7ED] px-3.5 py-1.5 text-xs font-semibold text-[#C2410C] shadow-2xs"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#EA580C] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#EA580C]" />
              </span>
              {PERSONAL_INFO.availability}
            </motion.div>

            {/* Animated Role Ticker */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="mt-6 flex items-center gap-2 text-sm font-mono text-[#52525B]"
            >
              <ShieldCheck className="h-4 w-4 text-[#EA580C] shrink-0" />
              <div className="relative h-5 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={HERO_CONTENT.highlights[highlightIndex]}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="block font-medium text-[#3F3F46]"
                  >
                    {HERO_CONTENT.highlights[highlightIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="mt-3 text-4xl font-extrabold tracking-tight text-[#18181B] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]"
            >
              {HERO_CONTENT.heading}
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-4 text-xl sm:text-2xl font-semibold tracking-tight text-[#EA580C]"
            >
              {HERO_CONTENT.subheading}
            </motion.p>

            {/* Supporting Text */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26 }}
              className="mt-4 max-w-xl text-base sm:text-lg text-[#52525B] leading-relaxed"
            >
              {HERO_CONTENT.supportingText}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#EA580C] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(234,88,12,0.5)] transition-all hover:bg-[#C2410C] hover:-translate-y-0.5"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-xl border border-[#E7E5E4] bg-white px-5 py-3 text-sm font-semibold text-[#18181B] shadow-2xs transition-all hover:border-[#18181B]/30 hover:bg-[#F4F3EF] hover:-translate-y-0.5 cursor-pointer"
              >
                <Download className="h-4 w-4 text-[#EA580C]" />
                Download Resume
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-[#3F3F46] transition-colors hover:bg-[#F4F3EF] hover:text-[#18181B]"
              >
                <Mail className="h-4 w-4" />
                Contact Me
              </a>
            </motion.div>

            {/* Social Links & Location Meta */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-8 flex flex-wrap items-center gap-5 pt-6 border-t border-[#E7E5E4]/80"
            >
              <div className="flex items-center gap-2.5">
                <a
                  href={PERSONAL_INFO.socials.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => handleSocialClick(e, PERSONAL_INFO.socials.github)}
                  aria-label="GitHub profile (editable placeholder)"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E7E5E4] bg-white px-3 py-1.5 text-xs font-medium text-[#3F3F46] transition-all hover:border-[#EA580C]/40 hover:text-[#EA580C]"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PERSONAL_INFO.socials.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => handleSocialClick(e, PERSONAL_INFO.socials.linkedin)}
                  aria-label="LinkedIn profile (editable placeholder)"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E7E5E4] bg-white px-3 py-1.5 text-xs font-medium text-[#3F3F46] transition-all hover:border-[#EA580C]/40 hover:text-[#EA580C]"
                >
                  <LinkedinIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-[#71717A]">
                <MapPin className="h-3.5 w-3.5 text-[#EA580C]" />
                <span>{PERSONAL_INFO.college} • {PERSONAL_INFO.location}</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Profile Image Area (Replaceable Placeholder) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-sm">
              {/* Subtle offset accent frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-[#F97316]/20 via-[#FED7AA]/20 to-transparent blur-sm"
              />

              <div className="relative overflow-hidden rounded-3xl border border-[#E7E5E4] bg-white p-3 shadow-[0_20px_50px_-15px_rgba(24,24,27,0.08)]">
                {PERSONAL_INFO.profileImage ? (
                  <img
                    src={PERSONAL_INFO.profileImage}
                    alt={PERSONAL_INFO.profileImageAlt}
                    className="aspect-[4/4.4] w-full rounded-2xl object-cover"
                  />
                ) : (
                  <div className="relative flex aspect-[4/4.4] w-full flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-[#FAF9F6] via-[#FFF7ED] to-[#FFEDD5]/50 border border-dashed border-[#D6D3D1] p-6 text-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#18181B] text-[#FAF9F6] shadow-md">
                      <User className="h-9 w-9 text-[#FB923C]" />
                    </div>
                    <p className="mt-5 font-sans text-base font-bold text-[#18181B]">
                      {PERSONAL_INFO.name}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#52525B]">
                      {PERSONAL_INFO.degree} • {PERSONAL_INFO.college}
                    </p>
                    <span className="mt-4 inline-block rounded-lg bg-white/90 px-3 py-1.5 font-mono text-[11px] text-[#71717A] border border-[#E7E5E4]">
                      Photo placeholder: set profileImage in portfolioData.js
                    </span>
                  </div>
                )}

                {/* Bottom Info Bar */}
                <div className="mt-3 flex items-center justify-between rounded-2xl bg-[#FAF9F6] px-4 py-3 border border-[#E7E5E4]/70">
                  <div>
                    <p className="text-xs font-medium text-[#71717A]">Academic Focus</p>
                    <p className="text-sm font-semibold text-[#18181B]">
                      B.Tech Cybersecurity
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-medium text-[#71717A]">CGPA</p>
                    <p className="font-mono text-sm font-bold text-[#EA580C]">
                      {PERSONAL_INFO.cgpa}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
