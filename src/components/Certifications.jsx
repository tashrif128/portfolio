import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { certifications } from "../data/profile.js";

export default function Certifications() {
  return (
    <section id="certifications" className="section-pad">
      <div className="content-col">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl text-ink font-semibold mb-14"
        >
          Certifications & Professional Development
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="flex items-start gap-3 border border-line rounded-lg p-5"
            >
              <Award className="text-teal shrink-0 mt-0.5" size={18} strokeWidth={1.6} />
              <div className="min-w-0">
                <p className="text-ink text-sm font-medium">{c.name}</p>
                <p className="text-muted text-xs mt-1">
                  {c.issuer}
                  {c.year ? ` · ${c.year}` : ""}
                </p>
                {c.file && (
                  <a
                    href={`${import.meta.env.BASE_URL}certificates/${c.file}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-teal mt-3 hover:text-ink transition-colors"
                  >
                    View certificate <ExternalLink size={12} />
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
