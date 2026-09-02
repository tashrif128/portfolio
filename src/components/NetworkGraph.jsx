import { motion } from "framer-motion";

// A small optimization/flow graph — nodes represent decision points,
// edges represent the flow being optimized (supply chain / data / capital).
// Draws itself once on mount; no looping animation.
const nodes = [
  { id: "n1", x: 60, y: 260, r: 5, color: "teal" },
  { id: "n2", x: 170, y: 120, r: 6, color: "teal" },
  { id: "n3", x: 170, y: 340, r: 4, color: "muted" },
  { id: "n4", x: 300, y: 200, r: 7, color: "blue" },
  { id: "n5", x: 300, y: 60, r: 4, color: "muted" },
  { id: "n6", x: 430, y: 130, r: 5, color: "teal" },
  { id: "n7", x: 430, y: 300, r: 5, color: "teal" },
  { id: "n8", x: 540, y: 210, r: 6, color: "blue" },
];

const edges = [
  ["n1", "n2"],
  ["n1", "n3"],
  ["n2", "n4"],
  ["n3", "n4"],
  ["n4", "n5"],
  ["n4", "n6"],
  ["n4", "n7"],
  ["n6", "n8"],
  ["n7", "n8"],
  ["n5", "n6"],
];

const colorMap = {
  teal: "#4CC9C0",
  blue: "#3D7CF2",
  muted: "#5B6674",
};

function nodeById(id) {
  return nodes.find((n) => n.id === id);
}

export default function NetworkGraph() {
  return (
    <svg
      viewBox="0 0 600 400"
      className="w-full h-auto max-w-[560px]"
      role="img"
      aria-label="Illustrative network graph representing optimization across connected nodes"
    >
      <rect width="600" height="400" fill="none" />

      {edges.map(([a, b], i) => {
        const na = nodeById(a);
        const nb = nodeById(b);
        return (
          <motion.line
            key={`${a}-${b}`}
            x1={na.x}
            y1={na.y}
            x2={nb.x}
            y2={nb.y}
            stroke="#2A3542"
            strokeWidth="1.4"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.15 + i * 0.07, ease: "easeInOut" }}
          />
        );
      })}

      {nodes.map((n, i) => (
        <motion.circle
          key={n.id}
          cx={n.x}
          cy={n.y}
          r={n.r}
          fill={colorMap[n.color]}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            duration: 0.5,
            delay: 0.9 + i * 0.06,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{ transformOrigin: `${n.x}px ${n.y}px` }}
        />
      ))}

      <motion.circle
        cx={300}
        cy={200}
        r={22}
        fill="none"
        stroke="#4CC9C0"
        strokeWidth="1"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 0.35, scale: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        style={{ transformOrigin: "300px 200px" }}
      />
    </svg>
  );
}
