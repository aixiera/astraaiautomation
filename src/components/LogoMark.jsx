import { KB_MARK_FILL, KB_MARK_PATH, KB_MARK_RADIUS, KB_MARK_TILE } from '../brand/kbMark.js';

// Inline KB monogram. Decorative by default because the adjacent wordmark already names the site.
export default function LogoMark({ className = '', title }) {
  const labelled = Boolean(title);
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      className={className}
      role={labelled ? 'img' : undefined}
      aria-hidden={labelled ? undefined : true}
      aria-label={labelled ? title : undefined}
    >
      {labelled ? <title>{title}</title> : null}
      <rect width="512" height="512" rx={KB_MARK_RADIUS} fill={KB_MARK_TILE} />
      <path fill={KB_MARK_FILL} d={KB_MARK_PATH} />
    </svg>
  );
}
