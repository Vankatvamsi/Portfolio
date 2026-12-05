import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, FileText, Link2 } from "lucide-react";

export default function InfoModal({ modal, onClose }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (modal) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modal, onClose]);

  return (
    <AnimatePresence>
      {modal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#18181B]/45 backdrop-blur-xs p-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="info-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-[#E7E5E4] bg-white p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C] border border-[#FED7AA]">
                {modal.kind === "resume" ? (
                  <FileText className="h-5 w-5" />
                ) : (
                  <Link2 className="h-5 w-5" />
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-[#71717A] transition-colors hover:bg-[#F4F3EF] hover:text-[#18181B] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <h3
              id="info-modal-title"
              className="mt-4 text-lg font-bold text-[#18181B]"
            >
              {modal.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
              {modal.description}
            </p>

            {modal.steps && (
              <ol className="mt-4 space-y-2 rounded-xl border border-[#E7E5E4] bg-[#FAF9F6] p-4 text-xs text-[#3F3F46] list-decimal list-inside">
                {modal.steps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            )}

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-[#18181B] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#EA580C] cursor-pointer"
              >
                Got it
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
