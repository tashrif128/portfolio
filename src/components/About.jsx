import { motion } from "framer-motion";
import AnimatedCounter from "./AnimatedCounter.jsx";
import { stats } from "../data/profile.js";

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="content-col grid md:grid-cols-[1.3fr_1fr] gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl text-ink font-semibold mb-6">
            About
          </h2>
          <div className="space-y-5 text-muted leading-relaxed max-w-xl">
            <p>
              I'm a detail-oriented finance and business analyst with over{" "}
              <span className="text-ink">six years of experience</span> across
              financial planning, data analysis, performance management,
              management reporting, logistics, and business operations.
            </p>
            <p>
              I'm currently pursuing an{" "}
              <span className="text-ink">
                M.Sc. in Operations Research &amp; Business Analytics
              </span>{" "}
              at{" "}
              <span className="text-ink">
                Otto-von-Guericke University Magdeburg
              </span>
              , with a focus on{" "}
              <span className="text-ink">Financial Engineering</span>.
            </p>
            <p>
              My experience combines financial and operational data quality,
              Excel and Power BI reporting, ERP data maintenance, cost and KPI
              analysis, 3PL and warehouse analysis, and cross-functional
              business support. Academic work extends that foundation into
              Python, econometrics, machine learning, SQL, databases,
              blockchain, and option pricing.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 gap-6 content-start"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="border border-line rounded-lg p-6 bg-surface/40"
            >
              <AnimatedCounter value={s.value} suffix={s.suffix} />
              <p className="text-sm text-muted mt-2">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
