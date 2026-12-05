import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X, CheckCircle2 } from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import SectionHeader from "./SectionHeader";
import ProjectVisual from "./ProjectVisual";
import { PROJECTS } from "../data/portfolioData";

function ProjectRepositoryAction({ githubUrl, projectTitle }) {
  const cleanUrl = typeof githubUrl === "string" ? githubUrl.trim() : "";

  if (cleanUrl) {
    return (
      <a
        href={cleanUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${projectTitle} GitHub Repository in a new tab`}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#18181B] bg-[#18181B] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#EA580C] hover:bg-[#EA580C]"
      >
        <GithubIcon className="h-4 w-4" />
        <span>GitHub Repository</span>
      </a>
    );
  }

  return (
    <div className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#D6D3D1] bg-white/70 px-4 py-2.5 text-xs font-medium text-[#71717A]">
      <GithubIcon className="h-3.5 w-3.5 text-[#A1A1AA]" />
      <span>Repository link coming soon</span>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    if (selectedProject) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="py-20 sm:py-24 border-t border-[#E7E5E4]/80 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Selected engineering work"
          description="Practical applications spanning machine learning, algorithmic systems, Linux CLI tooling, task scheduling, and backend APIs."
        />

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E7E5E4] bg-[#FAF9F6] transition-all duration-300 hover:-translate-y-1 hover:border-[#EA580C]/40 hover:bg-white hover:shadow-[0_18px_40px_-15px_rgba(24,24,27,0.1)]"
            >
              {/* Unique Project Visual */}
              <div className="border-b border-[#E7E5E4]/80 overflow-hidden">
                <ProjectVisual type={project.visualType} />
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#EA580C]">
                    {project.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`View details for ${project.title}`}
                    className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-[#52525B] transition-colors hover:bg-[#FFF7ED] hover:text-[#EA580C] cursor-pointer"
                  >
                    Details
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <h3 className="mt-2 text-lg font-bold tracking-tight text-[#18181B]">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#52525B] flex-1">
                  {project.summary}
                </p>

                {/* Verified Technology Tags */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-[#E7E5E4] bg-white px-2.5 py-1 text-[11px] font-medium text-[#3F3F46]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Single GitHub Repository Action or Coming Soon Label */}
                <div className="mt-5 pt-4 border-t border-[#E7E5E4]/80">
                  <ProjectRepositoryAction
                    githubUrl={project.githubUrl}
                    projectTitle={project.title}
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Expandable Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#18181B]/45 backdrop-blur-xs p-4"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-3xl border border-[#E7E5E4] bg-white shadow-2xl"
            >
              <div className="relative border-b border-[#E7E5E4]">
                <ProjectVisual type={selectedProject.visualType} />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="absolute top-3 right-3 rounded-xl bg-white/90 p-2 text-[#18181B] shadow-sm border border-[#E7E5E4] transition-colors hover:bg-[#FAF9F6] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 sm:p-7">
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#EA580C]">
                  {selectedProject.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 text-2xl font-bold text-[#18181B]"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#52525B]">
                  {selectedProject.summary}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {selectedProject.details.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#3F3F46]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-[#E7E5E4] bg-[#FAF9F6] px-2.5 py-1 text-xs font-medium text-[#3F3F46]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 pt-5 border-t border-[#E7E5E4]">
                  <ProjectRepositoryAction
                    githubUrl={selectedProject.githubUrl}
                    projectTitle={selectedProject.title}
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
