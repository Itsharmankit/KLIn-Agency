import "./Logo.css";

// Letter groups below, in order; motion code builds its selectors from this list.
export const LETTERS = ["k", "l", "i", "n"];

// KLIN wordmark: geometric letters on one stroke width, the I's dot in the accent.
export default function Logo({ className = "", title = "KLIN" }) {
  return (
    <svg className={`logo ${className}`} viewBox="0 0 222 80" role="img" aria-label={title}>
      <g fill="currentColor">
        <g className="logo__k">
          <rect x="0" y="0" width="16" height="80" />
          <polygon points="16,40 46,0 66,0 30,48" />
          <polygon points="26,42 66,80 46,80 16,52" />
        </g>
        <g className="logo__l">
          <rect x="76" y="0" width="16" height="80" />
          <rect x="76" y="64" width="44" height="16" />
        </g>
        <g className="logo__i">
          <rect x="130" y="22" width="16" height="58" />
          <rect className="logo__dot" x="130" y="0" width="16" height="14" />
        </g>
        <g className="logo__n">
          <rect x="156" y="0" width="16" height="80" />
          <rect x="206" y="0" width="16" height="80" />
          <polygon points="156,0 174,0 222,80 204,80" />
        </g>
      </g>
    </svg>
  );
}
