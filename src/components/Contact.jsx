import { motion } from "framer-motion";
import { Mail, Phone, Github, Linkedin, MapPin, MoveRight } from "lucide-react";
import { contact } from "../data/profile.js";

const items = [
  { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
  { icon: Phone, label: "Phone", value: contact.phone, href: `tel:${contact.phone.replace(/\s+/g, "")}` },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/tashrif-128", href: contact.linkedin },
  { icon: Github, label: "GitHub", value: "github.com/tashrif128", href: contact.github },
];

export default function Contact() {
  return (
    <section id="contact" className="section-pad">
      <div className="content-col">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <h2 className="text-3xl md:text-4xl text-ink font-semibold mb-5">
            Let's talk
          </h2>
          <p className="text-muted leading-relaxed">
            Open to finance and analytics opportunities, including Financial
            Analyst, Finance Data Analyst, Business Analyst, Data Analyst, BI
            &amp; Reporting Analyst, and related decision-support roles. My
            background combines financial and operational data, ERP data
            quality, Excel and Power BI reporting, Python and SQL, plus
            graduate-level study in Operations Research and Financial
            Engineering. I am available to relocate immediately for the right
            opportunity.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          {items.map((item, i) => (
            <motion.a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noreferrer" : undefined}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group border border-line rounded-lg p-6 hover:border-teal/40 transition-colors"
            >
              <item.icon className="text-teal mb-4" size={20} strokeWidth={1.6} />
              <p className="text-xs text-muted mb-1">{item.label}</p>
              <p className="text-sm text-ink group-hover:text-teal transition-colors break-all">
                {item.value}
              </p>
            </motion.a>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-muted text-sm mt-8">
          <span className="flex items-center gap-2">
            <MapPin size={15} />
            {contact.location}
          </span>
          <span className="hidden sm:block text-line">•</span>
          <span className="flex items-center gap-2 text-ink">
            <MoveRight size={15} className="text-teal" />
            {contact.relocation}
          </span>
        </div>
      </div>
    </section>
  );
}
