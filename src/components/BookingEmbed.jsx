import { BOOKING_EMBED_URL } from '../config.js';

// Inline Google Calendar appointment schedule. Lazy-loaded: the iframe is only
// fetched when it scrolls near the viewport.
export default function BookingEmbed({ loading = 'lazy', url = BOOKING_EMBED_URL, height = 600, title = 'Book a free assessment with Astra AI Automation (Google Calendar)', className = '' }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-line bg-white ${className}`}>
      <iframe
        src={url}
        title={title}
        loading={loading}
        width="100%"
        height={height}
        style={{ border: 0 }}
        className="block w-full"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
}
