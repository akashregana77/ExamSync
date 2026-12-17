import './brand.css';

/**
 * UniSync mark — a NeoPOP "plunk" block (face + skewed right/bottom edges)
 * carrying a "U" glyph with a sync dot.
 */
export function LogoMark({ size = 36, title = 'UniSync' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      role="img"
      aria-label={title}
      className="es-logo-mark"
    >
      <polygon points="34,0 38,4 38,38 34,34" fill="#B38E30" />
      <polygon points="0,34 34,34 38,38 4,38" fill="#806623" />
      <rect x="0" y="0" width="34" height="34" fill="#FFCB45" />
      <path d="M9 9v9a8 8 0 0 0 16 0V9" fill="none" stroke="#0D0D0D" strokeWidth="4.5" />
      <circle cx="17" cy="27.5" r="2.6" fill="#6A35FF" />
    </svg>
  );
}

export default function Logo({ size = 32, showWordmark = true, tagline }) {
  return (
    <span className="es-logo">
      <LogoMark size={size} />
      {showWordmark && (
        <span className="es-logo-text">
          <span className="es-logo-word">
            uni<em>sync</em>
          </span>
          {tagline && <span className="es-logo-tagline">{tagline}</span>}
        </span>
      )}
    </span>
  );
}
