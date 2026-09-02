import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/projects.js";
import ProjectModal from "./ProjectModal.jsx";

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section id="projects" className="section-pad">
      <div className="content-col">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl text-ink font-semibold mb-14"
        >
          Selected projects
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <motion.button
              key={p.id}
              onClick={() => setActiveProject(p)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.06 }}
              className="group text-left relative flex gap-5 border border-line rounded-lg p-6 hover:border-teal/40 transition-colors bg-surface/20"
            >
              <div className="w-[3px] rounded-full bg-line group-hover:bg-teal transition-colors shrink-0" />

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-teal font-mono mb-2">
                      {p.category}
                    </p>
                    <h3 className="text-ink font-display text-lg leading-snug">
                      {p.title}
                    </h3>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="text-muted group-hover:text-teal transition-colors shrink-0 mt-1"
                  />
                </div>

                <p className="text-sm text-muted mt-3 leading-relaxed line-clamp-2">
                  {p.problem}
                </p>

                <p className="text-sm text-ink mt-3 leading-relaxed">
                  {p.result}
                </p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {p.tools.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono text-muted border border-line rounded px-2 py-1"
                    >
                      {t}
                    </span>
                  ))}
                  {p.tools.length > 3 && (
                    <span className="text-xs font-mono text-muted px-2 py-1">
                      +{p.tools.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
