import { motion } from "framer-motion";
import { languages } from "../data/profile.js";

export default function Languages() {
  return (
    <section id="languages" className="section-pad bg-surface/30">
      <div className="content-col">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl text-ink font-semibold mb-14"
        >
          Languages
        </motion.h2>

        <div className="flex flex-wrap gap-4">
          {languages.map((l, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="border border-line rounded-lg px-6 py-4 min-w-[200px]"
            >
              <p className="text-ink font-display text-base">{l.name}</p>
              <p className="text-muted text-sm mt-1">{l.level}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
