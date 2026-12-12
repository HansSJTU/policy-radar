import { Plane } from 'lucide-react';

// The course and the dial share the engraving's 3:1 canvas, so they stay
// aligned with the skyline as the masthead resizes.
export function Harbor() {
  return (
    <div className="harbor" aria-hidden="true">
      <svg viewBox="0 0 900 300" fill="none" stroke="currentColor">
        <g opacity=".2">
          <circle cx="562" cy="212" r="148" />
          <circle cx="562" cy="212" r="205" />
          <circle cx="562" cy="212" r="258" strokeDasharray="4 6" />
          <circle cx="562" cy="212" r="267" strokeDasharray="1 9.485" strokeWidth="5" />
          <path d="M562 212 785 36M562 212 351 30" />
        </g>
        <g fill="currentColor" stroke="none">
          <circle cx="715" cy="75.5" r="3" />
          <circle cx="715" cy="75.5" r="8" opacity=".14" />
          <circle cx="451" cy="114" r="3" />
        </g>
        <path d="M87 202C253 185 210 71 350 54" strokeWidth="1.4" strokeDasharray="5 6" opacity=".7" />
        <Plane x="359" y="37" width="34" height="34" fill="currentColor" strokeWidth=".8" transform="rotate(37 376 54)" />
      </svg>
    </div>
  );
}
