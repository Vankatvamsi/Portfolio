import { motion } from "framer-motion";
import { Award, ExternalLink, FileText, Image as ImageIcon, CheckCircle2 } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { CERTIFICATIONS } from "../data/portfolioData";

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="py-20 sm:py-24 border-t border-[#E7E5E4]/80 bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Certifications"
          title="Verified learning & coursework"
          description="Structured academic and programming certifications strengthening core computer science and software engineering."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {CERTIFICATIONS.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="flex flex-col justify-between rounded-2xl border border-[#E7E5E4] bg-[#FAF9F6] p-6 sm:p-7 transition-all hover:border-[#EA580C]/40 hover:bg-white hover:shadow-sm"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C] border border-[#FED7AA]">
                    <Award className="h-5 w-5" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#E7E5E4] px-3 py-1 text-xs font-medium text-[#3F3F46]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#EA580C]" />
                    {cert.status}
                  </span>
                </div>

                <h3 className="mt-5 text-lg sm:text-xl font-bold text-[#18181B]">
                  {cert.title}
                </h3>
                <p className="mt-1.5 text-sm font-semibold text-[#EA580C]">
                  {cert.issuer}
                </p>
                <p className="mt-1 font-mono text-xs text-[#52525B]">
                  {cert.duration}
                </p>
              </div>

              {/* Certificate Preview / Verification Slot */}
              <div className="mt-6 pt-5 border-t border-[#E7E5E4]/80 space-y-3">
                {cert.credentialId && (
                  <p className="font-mono text-xs text-[#52525B]">
                    Roll No: <span className="font-semibold text-[#18181B]">{cert.credentialId}</span>
                  </p>
                )}

                {cert.certificateImage ? (
                  <img
                    src={cert.certificateImage}
                    alt={`${cert.title} certificate`}
                    className="h-36 w-full rounded-xl object-cover border border-[#E7E5E4]"
                  />
                ) : cert.certificatePdf ? (
                  <a
                    href={cert.certificatePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#18181B] bg-[#18181B] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#EA580C] hover:bg-[#EA580C]"
                  >
                    <FileText className="h-4 w-4" />
                    <span>View Certificate (PDF)</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <div className="flex items-center gap-2.5 rounded-xl border border-dashed border-[#D6D3D1] bg-white/80 px-3.5 py-2.5 text-xs text-[#71717A]">
                    <ImageIcon className="h-4 w-4 shrink-0 text-[#A1A1AA]" />
                    <span>
                      Certificate preview slot — add image path in{" "}
                      <code className="font-mono text-[#3F3F46]">portfolioData.js</code>
                    </span>
                  </div>
                )}

                {cert.verificationUrl && (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#18181B] hover:text-[#EA580C]"
                  >
                    Verify Certificate
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
