import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import useRichMotion from '../../hooks/useRichMotion.js';

// One entry per WebGL / canvas scene. Each is its own chunk, fetched only when
// the scene is near the viewport AND the device is allowed to run it.
const SCENES = {
  ascii: lazy(() => import('../reactbits/GradientASCII/GradientASCII.jsx')),
  waves: lazy(() => import('../reactbits/PatternWaves/PatternWaves.jsx')),
  laser: lazy(() => import('../reactbits/LaserFlow/LaserFlow.jsx').then(m => ({ default: m.LaserFlow ?? m.default }))),
  dither: lazy(() => import('../reactbits/DitherVeil/DitherVeil.jsx')),
  electric: lazy(() => import('../reactbits/ElectricLogo/ElectricLogo.jsx')),
};

// Renders `fallback` (static CSS or an <img>) always, and layers the live scene on
// top only when: motion is allowed, WebGL2 works, the device is not low-end, the
// viewport is >= minWidth, and the block is within `rootMargin` of the viewport.
// Leaving the viewport unmounts the scene, which frees its WebGL context.
export default function LazyScene({ scene, fallback = null, minWidth = 768, rootMargin = '250px', inset = 'inset-0', interactive = false, className = '', ...props }) {
  const ref = useRef(null);
  const rich = useRichMotion(minWidth);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !rich) return undefined;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [rich, rootMargin]);
  const Comp = SCENES[scene];
  return (
    <div ref={ref} aria-hidden="true" className={`absolute ${inset} overflow-hidden ${interactive ? '' : 'pointer-events-none'} ${className}`} data-scene={scene} data-live={rich && near ? 'true' : 'false'}>
      {fallback}
      {rich && near && Comp && (
        <Suspense fallback={null}>
          <div className="absolute inset-0"><Comp {...props} /></div>
        </Suspense>
      )}
    </div>
  );
}
