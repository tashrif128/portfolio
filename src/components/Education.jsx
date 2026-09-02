import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education } from "../data/profile.js";

export default function Education() {
  return (
    <section id="education" className="section-pad bg-surface/30">
      <div className="content-col">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl text-ink font-semibold mb-14"
        >
          Education
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6">
          {education.map((e, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="border border-line rounded-lg p-7"
            >
              <GraduationCap className="text-teal mb-4" size={22} strokeWidth={1.6} />
              <h3 className="text-ink font-display text-lg leading-snug">
                {e.degree}
              </h3>
              <p className="text-teal text-sm mt-1.5">{e.specialization}</p>
              <p className="text-muted text-sm mt-3">{e.institution}</p>
              <p className="num text-xs text-muted mt-1">{e.dates}</p>
              <p className="text-sm text-muted mt-4 leading-relaxed">
                {e.notes}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
