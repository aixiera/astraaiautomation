// ─────────────────────────────────────────────────────────────────────────────
// SHOWCASE PHOTOS: the single place to swap or add photos for the circular
// carousel ("From the exam room to the front desk").
//
// To replace a photo : drop your file into /public/showcase/ and change `src`.
// To add a photo     : copy one object below. 3 to 10 photos work best.
// To remove a photo  : delete its object.
//
//   src      path under /public (self-hosted; never hotlink)
//   alt      what the picture shows (read by screen readers; required)
//   title    caption line shown under the carousel
//   subtitle smaller caption text
//   credit   photographer, shown in the on-site credit line + CREDITS.md
//   license  short license note for the record
//
// Tips: portrait 4:5 images around 800x1000 px, under ~120 KB each (WebP or JPG).
// ─────────────────────────────────────────────────────────────────────────────
export const SHOWCASE = [
  {
    src: '/showcase/showcase-exam-room.webp',
    alt: 'An eye-exam chair and slit lamp in a bright, clean exam room',
    title: 'Exam room',
    subtitle: 'Ready before the patient arrives',
    credit: 'Fernando Capetillo / Pexels',
    license: 'Pexels License',
  },
  {
    src: '/showcase/showcase-frames.webp',
    alt: 'Rows of eyeglass frames on a retail display wall',
    title: 'Frame wall',
    subtitle: 'Fittings booked in seconds',
    credit: 'Ksenia Chernaya / Pexels',
    license: 'Pexels License',
  },
  {
    src: '/showcase/showcase-eye-chart.webp',
    alt: 'A printed eye chart of black rings with a contact-lens case in the middle',
    title: 'Eye chart',
    subtitle: 'Intake done before the exam',
    credit: 'Pavel Danilyuk / Pexels',
    license: 'Pexels License',
  },
  {
    src: '/showcase/showcase-reception.webp',
    alt: 'A modern clinic reception counter with soft blue lighting',
    title: 'Front desk',
    subtitle: 'Calls and recalls handled for you',
    credit: 'Pavel Danilyuk / Pexels',
    license: 'Pexels License',
  },
];

// Non-photo settings for the carousel; change freely.
export const SHOWCASE_OPTIONS = { cardWidth: 250, aspectRatio: 0.8, gap: 40, speed: 10, preset: 'cylinder' };
