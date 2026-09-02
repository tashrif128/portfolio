import { AnimatePresence, motion } from "framer-motion";
import { X, Github } from "lucide-react";
import { useEffect } from "react";

const fields = [
  ["businessProblem", "Project context"],
  ["objective", "Objective"],
  ["data", "Scope / data"],
  ["methodology", "Methodology"],
  ["analysis", "Analysis / implementation"],
  ["results", "Project output"],
  ["businessImpact", "Skills demonstrated"],
];

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    if (project) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-start md:items-center justify-center p-0 md:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative bg-surface border border-line w-full md:max-w-2xl md:rounded-xl max-h-[90vh] overflow-y-auto"
          >
            <div className="sticky top-0 bg-surface border-b border-line px-6 md:px-8 py-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-teal font-mono mb-1.5">
                  {project.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="text-ink font-display text-xl md:text-2xl leading-snug"
                >
                  {project.title}
                </h3>
              </div>
              <button
                onClick={onClose}
                aria-label="Close project details"
                className="text-muted hover:text-ink transition-colors shrink-0 mt-1"
              >
                <X size={20} />
              </button>
            </div>

            <div className="px-6 md:px-8 py-7 space-y-6">
              <div className="flex flex-wrap gap-2">
                {project.tools.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono text-muted border border-line rounded px-2 py-1"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {fields.map(([key, label]) => (
                <div key={key}>
                  <h4 className="text-sm text-teal font-mono mb-1.5">
                    {label}
                  </h4>
                  <p className="text-sm text-muted leading-relaxed">
                    {project.detail[key]}
                  </p>
                </div>
              ))}

              <a
                href={project.detail.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-ink border border-line rounded-md px-4 py-2.5 hover:border-teal/50 hover:text-teal transition-colors"
              >
                <Github size={16} />
                View on GitHub
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
