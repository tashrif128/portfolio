import { motion } from "framer-motion";
import { ArrowDownToLine, Mail, FolderGit2 } from "lucide-react";
import NetworkGraph from "./NetworkGraph.jsx";
import Portrait from "./Portrait.jsx";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28"
    >
      <div
        className="absolute inset-0 bg-dot-grid bg-dot-grid opacity-[0.35] pointer-events-none"
        style={{
          maskImage: "linear-gradient(to bottom, black, transparent 75%)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent 75%)",
        }}
        aria-hidden="true"
      />

      <div className="content-col px-6 md:px-10 relative grid md:grid-cols-[1.15fr_0.85fr] gap-14 items-center">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-6xl leading-[1.05] text-ink font-semibold tracking-tight"
          >
            Tashrif Ahmed
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-3 text-lg text-muted"
          >
            Finance · Business Analytics · BI &amp; Reporting · Operations Research
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 text-base md:text-lg text-muted max-w-xl leading-relaxed"
          >
            Finance and business analyst with hands-on experience across three
            finance roles in budgeting, forecasting, variance analysis,
            management reporting, controlling, and financial data quality.
            M.Sc. student in Operations Research &amp; Business Analytics
            (Financial Engineering), combining Excel, Power BI, Python, and SQL
            to support data-driven business decisions. Open to internships and
            working student roles in Finance, Controlling, FP&amp;A, Business
            Intelligence, and Data Analytics.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-teal text-base font-medium px-5 py-3 rounded-md hover:bg-teal-dim transition-colors"
            >
              <FolderGit2 size={17} />
              View projects
            </a>
            <a
              href={`${import.meta.env.BASE_URL}CV_Tashrif_Ahmed.pdf`}
              download
              className="inline-flex items-center gap-2 border border-line text-ink text-sm font-medium px-5 py-3 rounded-md hover:border-teal/50 hover:text-teal transition-colors"
            >
              <ArrowDownToLine size={16} />
              Download CV
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-muted text-sm font-medium px-2 py-3 hover:text-ink transition-colors"
            >
              <Mail size={16} />
              Contact me
            </a>
          </motion.div>
        </div>

        <div className="relative flex flex-col md:flex-row items-center md:items-end gap-8 md:gap-0 justify-center md:justify-end">
          <div className="hidden lg:block absolute -right-6 top-1/2 -translate-y-1/2 w-[380px] opacity-70 pointer-events-none">
            <NetworkGraph />
          </div>
          <div className="relative">
            <Portrait />
          </div>
        </div>
      </div>
    </section>
  );
}
