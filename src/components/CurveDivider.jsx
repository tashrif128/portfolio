// A thin "optimization curve" stroke used instead of a plain <hr> between
// sections — nods to the analytics/OR subject matter without being loud.
export default function CurveDivider({ className = "" }) {
  return (
    <div className={`content-col px-6 md:px-10 ${className}`}>
      <svg
        viewBox="0 0 1180 40"
        className="w-full h-8 opacity-60"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 30 C 150 30, 220 10, 340 14 S 560 32, 700 18 S 950 4, 1180 20"
          fill="none"
          stroke="#1E2730"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}
