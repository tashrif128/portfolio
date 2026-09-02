import { motion } from "framer-motion";
import { Network, Workflow, Database, LineChart } from "lucide-react";
import { expertise } from "../data/profile.js";

const icons = [Network, Workflow, Database, LineChart];

export default function Expertise() {
  return (
    <section id="expertise" className="section-pad bg-surface/30">
      <div className="content-col">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl text-ink font-semibold mb-14"
        >
          Professional expertise
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line rounded-lg overflow-hidden">
          {expertise.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="bg-base p-7 flex flex-col gap-4"
              >
                <Icon className="text-teal" size={22} strokeWidth={1.6} />
                <h3 className="text-ink font-display text-lg">{item.title}</h3>
                <p className="text-sm text-muted leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
