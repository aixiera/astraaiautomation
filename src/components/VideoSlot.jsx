import { Play } from 'lucide-react';

// One 16:9 video slot on /assessment/book (pre-call video and the two demo videos).
// - url empty            -> dashed placeholder with "placeholder" text
// - url is a YouTube link -> privacy-friendly youtube-nocookie player, lazy loaded
// - url is any other link -> a simple preview card that opens the link (e.g. /demo),
//   so a non-YouTube link needs no code change.
// The URLs live in src/config.js (PRECALL_VIDEO_URL, DEMO_VIDEO_URLS).

// Accepts watch, youtu.be, shorts, live and embed links; returns the video id or ''.
export function youtubeId(url) {
  const s = String(url || '').trim();
  if (!s) return '';
  try {
    const u = new URL(s);
    const host = u.hostname.replace(/^(www|m)\./, '');
    let id = '';
    if (host === 'youtu.be') id = u.pathname.split('/')[1] || '';
    else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      const m = u.pathname.match(/^\/(?:embed|shorts|live)\/([^/?#]+)/);
      id = m ? m[1] : u.searchParams.get('v') || '';
    }
    return /^[\w-]{11}$/.test(id) ? id : '';
  } catch {
    return '';
  }
}

export default function VideoSlot({ url = '', title, placeholder, placeholderNote, linkLabel = 'Watch the demo', className = '' }) {
  const href = String(url || '').trim();
  const id = youtubeId(href);
  const state = id ? 'video' : href ? 'link' : 'placeholder';
  return (
    <div className={'video-slot aspect-video w-full overflow-hidden rounded-3xl border border-line bg-panel shadow-2xl shadow-black/40 ' + className} data-video-slot={state}>
      {id ? (
        <iframe
          src={'https://www.youtube-nocookie.com/embed/' + id + '?rel=0'}
          title={title}
          loading="lazy"
          className="block h-full w-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : href ? (
        <a href={href} className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[radial-gradient(ellipse_at_center,rgb(110_157_192/0.18),transparent_70%)] px-4 text-center no-underline transition hover:bg-accent/10">
          <span className="grid size-12 place-items-center rounded-full border border-accent/50 bg-accent/15 text-accent-strong sm:size-14">
            <Play className="size-5 translate-x-0.5 sm:size-6" fill="currentColor" aria-hidden="true" />
          </span>
          <span className="text-base font-semibold text-fg sm:text-lg">{linkLabel}</span>
        </a>
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 border-2 border-dashed border-accent/40 bg-[radial-gradient(ellipse_at_center,rgb(110_157_192/0.14),transparent_70%)] px-4 text-center" role="img" aria-label={placeholder}>
          <span className="grid size-12 place-items-center rounded-full border border-accent/50 bg-accent/15 text-accent-strong sm:size-16">
            <Play className="size-5 translate-x-0.5 sm:size-7" fill="currentColor" aria-hidden="true" />
          </span>
          <p className="text-base font-semibold text-fg sm:text-lg">{placeholder}</p>
          {placeholderNote && <p className="text-xs text-muted sm:text-sm">{placeholderNote}</p>}
        </div>
      )}
    </div>
  );
}
