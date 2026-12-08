import { useEffect, useState } from 'react';

// Decides whether the heavy WebGL / canvas scenes may run at all.
// "Rich" = visitor has not asked for reduced motion, did not enable data saver,
// the device is not obviously low-end (<= 2 GB RAM or <= 2 CPU threads),
// WebGL2 is available, and the viewport is at least `minWidth` wide.
// Everything else gets the static CSS fallback each scene ships with.
let capability; // cached: WebGL2 probe + device checks never change within a session

function deviceCanRender() {
  if (capability !== undefined) return capability;
  capability = false;
  try {
    const nav = navigator;
    if (nav.connection?.saveData) return capability;
    if (nav.deviceMemory && nav.deviceMemory <= 2) return capability;
    if (nav.hardwareConcurrency && nav.hardwareConcurrency <= 2) return capability;
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (gl) {
      capability = true;
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    }
  } catch {
    capability = false;
  }
  return capability;
}

export default function useRichMotion(minWidth = 768) {
  const compute = () => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    if (minWidth && !window.matchMedia(`(min-width: ${minWidth}px)`).matches) return false;
    return deviceCanRender();
  };
  const [rich, setRich] = useState(compute);
  useEffect(() => {
    const queries = [window.matchMedia('(prefers-reduced-motion: reduce)'), window.matchMedia(`(min-width: ${minWidth}px)`)];
    const on = () => setRich(compute());
    queries.forEach(q => q.addEventListener('change', on));
    on();
    return () => queries.forEach(q => q.removeEventListener('change', on));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [minWidth]);
  return rich;
}
