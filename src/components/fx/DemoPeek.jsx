import { useEffect, useState } from 'react';
import useReducedMotion from '../../hooks/useReducedMotion.js';

// Tiny looping mock of the /demo chat. Decorative only: the real demo lives on /demo.
// Messages stay in the layout at all times (opacity/clip) so the box never resizes.
const USER = 'Book an eye exam';
const BOT = 'Thu 10:30 is open';
const DONE = 'Booked Thu 10:30';

const SCRIPT = [
  { at: 400, phase: 'user' },
  { at: 1600, phase: 'bot' },
  { at: 2800, phase: 'done' },
];

export default function DemoPeek() {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState(reduced ? 'done' : 'idle');
  const [typed, setTyped] = useState(reduced ? USER.length : 0);

  useEffect(() => {
    if (reduced) {
      setPhase('done');
      setTyped(USER.length);
      return undefined;
    }

    let cancelled = false;
    let timers = [];
    let typeTimer;

    const clear = () => {
      timers.forEach(clearTimeout);
      timers = [];
      clearTimeout(typeTimer);
    };

    const run = () => {
      if (cancelled) return;
      clear();
      setPhase('idle');
      setTyped(0);
      SCRIPT.forEach(({ at, phase: next }) => {
        timers.push(setTimeout(() => {
          if (cancelled) return;
          setPhase(next);
          if (next === 'user') {
            let n = 0;
            const tick = () => {
              if (cancelled) return;
              n += 1;
              setTyped(n);
              if (n < USER.length) typeTimer = setTimeout(tick, 55);
            };
            tick();
          }
        }, at));
      });
      timers.push(setTimeout(run, 5600));
    };

    run();
    return () => {
      cancelled = true;
      clear();
    };
  }, [reduced]);

  const showUser = phase === 'user' || phase === 'bot' || phase === 'done';
  const showBot = phase === 'bot';
  const showDone = phase === 'done';
  const userText = reduced || phase !== 'user' ? USER : USER.slice(0, typed);

  return (
    <div className="demo-peek" aria-hidden="true">
      <span className="demo-peek__thread">
        <span className={`demo-peek__msg demo-peek__msg--user${showUser ? ' is-on' : ''}`}>
          {userText}
          {phase === 'user' && typed < USER.length ? <span className="demo-peek__caret" /> : null}
        </span>
        <span className={`demo-peek__msg demo-peek__msg--bot${showBot ? ' is-on' : ''}`}>{BOT}</span>
        <span className={`demo-peek__msg demo-peek__msg--bot demo-peek__msg--done${showDone ? ' is-on' : ''}`}>{DONE}</span>
      </span>
    </div>
  );
}
