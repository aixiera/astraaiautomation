import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import useReducedMotion from '../hooks/useReducedMotion.js';

const Aurora = lazy(() => import('./reactbits/Aurora/Aurora.jsx'));
const Silk = lazy(() => import('./reactbits/Silk/Silk.jsx'));

// Mounts a heavy WebGL background only when its section nears the viewport,
// and never when the visitor prefers reduced motion (a static gradient shows instead).
export default function LazyBackground({ type, className = '', fallback, ...props }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '200px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const Comp = type === 'silk' ? Silk : Aurora;
  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="absolute inset-0" style={{ background: fallback }} />
      {visible && !reduced && (
        <Suspense fallback={null}>
          <div className="absolute inset-0"><Comp {...props} /></div>
        </Suspense>
      )}
    </div>
  );
}
