// Signature element: a hand-drawn-style mehendi paisley line that "draws" itself in,
// echoing the trailing henna line-work the studio is known for.
export default function PaisleyDivider({ className = "" }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px w-12 bg-gold-line sm:w-20" />
      <svg
        width="52"
        height="34"
        viewBox="0 0 52 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path
          d="M26 4C33 8 40 8 44 4C48 12 40 22 30 22C34 26 30 30 26 30C22 30 18 26 22 22C12 22 4 12 8 4C12 8 19 8 26 4Z"
          stroke="#C9A24B"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength="1"
          style={{
            strokeDasharray: 1,
            strokeDashoffset: 1,
            animation: "draw 2.4s ease forwards",
          }}
        />
        <circle cx="26" cy="16" r="2.2" fill="#6E1E28" />
      </svg>
      <span className="h-px w-12 bg-gold-line sm:w-20" />
    </div>
  );
}
