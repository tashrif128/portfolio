import { motion } from "framer-motion";

// A restrained, editorial portrait frame — corner ticks nod to the
// data/analytics visual language without turning the photo into a graphic.
export default function Portrait() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.15 }}
      className="relative w-[220px] md:w-[250px] mx-auto md:mx-0"
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-sm border border-line">
        <img
          src={`${import.meta.env.BASE_URL}images/profile.jpg`}
          alt="Portrait of Tashrif Ahmed"
          className="w-full h-full object-cover"
          style={{ filter: "grayscale(0.15) contrast(1.03)" }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            boxShadow: "inset 0 0 0 1px rgba(76,201,192,0.15)",
          }}
        />
      </div>

      {/* corner ticks */}
      <span className="absolute -top-2 -left-2 w-4 h-4 border-t border-l border-teal/70" />
      <span className="absolute -bottom-2 -right-2 w-4 h-4 border-b border-r border-teal/70" />
    </motion.div>
  );
}
