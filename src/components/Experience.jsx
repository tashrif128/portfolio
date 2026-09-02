import { motion } from "framer-motion";
import { MapPin, Calendar } from "lucide-react";
import { experience } from "../data/profile.js";

export default function Experience() {
  return (
    <section id="experience" className="section-pad bg-surface/30">
      <div className="content-col">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl text-ink font-semibold mb-4"
        >
          Professional experience
        </motion.h2>


        <div className="relative pl-8 md:pl-10">
          <div className="absolute left-[7px] md:left-[9px] top-2 bottom-2 w-px bg-line" />

          <div className="flex flex-col gap-14">
            {experience.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="relative"
              >
                <span className="absolute -left-8 md:-left-10 top-1.5 w-3.5 h-3.5 rounded-full bg-base border-2 border-teal" />

                <div className="num text-xs text-teal mb-2">{i + 1}</div>
                <h3 className="text-ink font-display text-xl">{item.role}</h3>
                <p className="text-muted mt-1">{item.company}</p>

                <div className="flex flex-wrap gap-4 mt-3 text-xs text-muted">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={13} /> {item.dates}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin size={13} /> {item.location}
                  </span>
                </div>

                {item.description && (
                  <p className="text-sm text-muted mt-4 leading-relaxed max-w-xl">
                    {item.description}
                  </p>
                )}

                <ul className="mt-4 space-y-1.5 text-sm text-muted list-disc list-inside">
                  {item.responsibilities.map((r, idx) => (
                    <li key={idx}>{r}</li>
                  ))}
                </ul>

                {item.achievements?.length > 0 && (
                  <ul className="mt-3 space-y-1.5 text-sm text-ink list-disc list-inside">
                    {item.achievements.map((a, idx) => (
                      <li key={idx}>{a}</li>
                    ))}
                  </ul>
                )}

                <div className="flex flex-wrap gap-2 mt-4">
                  {item.tools.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono text-muted border border-line rounded px-2 py-1"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
