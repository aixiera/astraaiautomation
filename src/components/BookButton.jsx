import { CalendarCheck } from 'lucide-react';
import { BOOKING_READY, bookingHref } from '../config.js';

export default function BookButton({ className = '', size = 'md', label = 'Book a free assessment' }) {
  const sizes = { sm: 'px-4 py-2.5 text-sm', md: 'px-5 py-3.5 text-base', lg: 'px-7 py-4 text-lg' };
  return (
    <a
      href={bookingHref}
      {...(BOOKING_READY ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full bg-accent font-semibold text-[#061018] shadow-[0_8px_30px_-8px_rgba(110,157,192,0.7)] ring-1 ring-white/20 transition hover:-translate-y-0.5 hover:bg-accent-strong ${sizes[size]} ${className}`}
    >
      <CalendarCheck className="size-[1.15em]" aria-hidden="true" />
      {label}
    </a>
  );
}
