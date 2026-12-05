import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  Download,
  Send,
  AlertCircle,
  CheckCircle2,
  Info,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import SectionHeader from "./SectionHeader";
import { CONTACT_FORM_CONFIG, PERSONAL_INFO } from "../data/portfolioData";

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function Contact({ onOpenResume, onPlaceholderLink }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // { type: 'success' | 'error' | 'unconfigured', message: string }
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.subject.trim()) nextErrors.subject = "Please enter a subject.";
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    if (!validate()) return;

    // If no backend or email service endpoint is configured, be honest and offer mailto fallback.
    if (!CONTACT_FORM_CONFIG.endpoint) {
      setStatus({
        type: "unconfigured",
        message:
          "Your message passed validation, but no email backend is configured yet. To enable direct submissions, add a Formspree or Web3Forms endpoint to CONTACT_FORM_CONFIG.endpoint in src/data/portfolioData.js — or send directly via your email client below.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(CONTACT_FORM_CONFIG.endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Failed to send message.");
      }

      setStatus({
        type: "success",
        message: "Thank you! Your message has been sent successfully.",
      });
      setForm(INITIAL_FORM);
    } catch {
      setStatus({
        type: "error",
        message:
          "Could not send the message right now. Please try emailing directly at " +
          PERSONAL_INFO.email +
          ".",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoFallbackHref = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    form.subject || "Portfolio Inquiry"
  )}&body=${encodeURIComponent(
    `Hi Vankat,\n\n${form.message}\n\nBest regards,\n${form.name}${
      form.email ? ` (${form.email})` : ""
    }`
  )}`;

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
      id="contact"
      className="py-20 sm:py-24 border-t border-[#E7E5E4]/80 bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Let's connect"
          description="Open to internship opportunities, engineering collaborations, and interesting technical conversations."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Direct Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="rounded-2xl border border-[#E7E5E4] bg-[#FAF9F6] p-6 space-y-5">
              <a
                href={PERSONAL_INFO.emailHref}
                className="group flex items-start gap-4 rounded-xl p-2 -m-2 transition-colors hover:bg-white"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C] border border-[#FED7AA]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#71717A]">
                    Email
                  </p>
                  <p className="mt-0.5 text-sm sm:text-base font-semibold text-[#18181B] group-hover:text-[#EA580C] break-all">
                    {PERSONAL_INFO.email}
                  </p>
                </div>
              </a>

              <a
                href={PERSONAL_INFO.phoneHref}
                className="group flex items-start gap-4 rounded-xl p-2 -m-2 transition-colors hover:bg-white"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C] border border-[#FED7AA]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#71717A]">
                    Phone
                  </p>
                  <p className="mt-0.5 font-mono text-sm sm:text-base font-semibold text-[#18181B] group-hover:text-[#EA580C]">
                    {PERSONAL_INFO.phone}
                  </p>
                </div>
              </a>

              <div className="pt-4 border-t border-[#E7E5E4]">
                <p className="text-xs font-medium uppercase tracking-wider text-[#71717A] mb-3">
                  Profiles
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={PERSONAL_INFO.socials.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) =>
                      handleSocialClick(e, PERSONAL_INFO.socials.github)
                    }
                    className="inline-flex items-center gap-2 rounded-xl border border-[#E7E5E4] bg-white px-4 py-2 text-xs font-semibold text-[#18181B] transition-colors hover:border-[#EA580C]/40 hover:text-[#EA580C]"
                  >
                    <GithubIcon className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={PERSONAL_INFO.socials.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) =>
                      handleSocialClick(e, PERSONAL_INFO.socials.linkedin)
                    }
                    className="inline-flex items-center gap-2 rounded-xl border border-[#E7E5E4] bg-white px-4 py-2 text-xs font-semibold text-[#18181B] transition-colors hover:border-[#EA580C]/40 hover:text-[#EA580C]"
                  >
                    <LinkedinIcon className="h-4 w-4" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E7E5E4] bg-[#18181B] p-6 text-white">
              <h3 className="text-base font-bold">Need a copy of my resume?</h3>
              <p className="mt-1.5 text-sm text-[#A1A1AA]">
                Download my latest resume PDF with academic details, skills, and project highlights.
              </p>
              <button
                type="button"
                onClick={onOpenResume}
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#EA580C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#F97316] cursor-pointer"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </button>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#E7E5E4] bg-[#FAF9F6] p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#3F3F46] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#18181B] placeholder:text-[#A1A1AA] transition-colors focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20 ${
                      errors.name
                        ? "border-red-500"
                        : "border-[#E7E5E4] focus:border-[#EA580C]"
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#3F3F46] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#18181B] placeholder:text-[#A1A1AA] transition-colors focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20 ${
                      errors.email
                        ? "border-red-500"
                        : "border-[#E7E5E4] focus:border-[#EA580C]"
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#3F3F46] mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Internship opportunity / Project collaboration"
                  className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#18181B] placeholder:text-[#A1A1AA] transition-colors focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20 ${
                    errors.subject
                      ? "border-red-500"
                      : "border-[#E7E5E4] focus:border-[#EA580C]"
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-red-600">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#3F3F46] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#18181B] placeholder:text-[#A1A1AA] transition-colors focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20 resize-y ${
                    errors.message
                      ? "border-red-500"
                      : "border-[#E7E5E4] focus:border-[#EA580C]"
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-red-600">{errors.message}</p>
                )}
              </div>

              {/* Status Feedback */}
              {status && (
                <div
                  role="status"
                  className={`rounded-xl border p-4 text-sm ${
                    status.type === "success"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                      : status.type === "error"
                      ? "border-red-200 bg-red-50 text-red-900"
                      : "border-[#FED7AA] bg-[#FFF7ED] text-[#9A3412]"
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {status.type === "success" ? (
                      <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-emerald-600" />
                    ) : status.type === "error" ? (
                      <AlertCircle className="h-4 w-4 mt-0.5 shrink-0 text-red-600" />
                    ) : (
                      <Info className="h-4 w-4 mt-0.5 shrink-0 text-[#EA580C]" />
                    )}
                    <div className="space-y-2">
                      <p>{status.message}</p>
                      {status.type === "unconfigured" && (
                        <a
                          href={mailtoFallbackHref}
                          className="inline-flex items-center gap-1.5 font-semibold text-[#EA580C] underline underline-offset-2 hover:text-[#C2410C]"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          Open pre-filled email in your mail app
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-xs text-[#71717A]">
                  {CONTACT_FORM_CONFIG.endpoint
                    ? "Messages are delivered directly."
                    : "Note: Connect Formspree/Web3Forms in portfolioData.js for direct form delivery."}
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(234,88,12,0.45)] transition-all hover:bg-[#C2410C] disabled:opacity-60 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? "Sending..." : "Send Message"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
