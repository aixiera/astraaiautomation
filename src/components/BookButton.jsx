import { ArrowRight, CalendarCheck } from 'lucide-react';
import { bookingHref } from '../config.js';

// Every "Book a free assessment" button goes straight to the booking page
// (/assessment/book): calendar first, survey optional (v3, low friction).
export default function BookButton({ className = '', size = 'md', label = 'Book a free assessment' }) {
  const sizes = { sm: 'px-4 py-2.5 text-sm', md: 'px-5 py-3.5 text-base', lg: 'px-7 py-4 text-lg' };
  return (
    <a
      href={bookingHref}
      className={`btn-shine group inline-flex items-center justify-center gap-2.5 rounded-full bg-accent font-semibold text-[#061018] shadow-[0_8px_30px_-8px_rgba(110,157,192,0.7)] ring-1 ring-white/25 transition hover:-translate-y-0.5 hover:bg-accent-strong ${sizes[size]} ${className}`}
    >
      <CalendarCheck className="size-[1.15em]" aria-hidden="true" />
      {label}
      <ArrowRight className="size-[1em] transition group-hover:translate-x-0.5" aria-hidden="true" />
    </a>
  );
}