import VideoSlot from './VideoSlot.jsx';
import { DEMO_VIDEO_URLS } from '../config.js';

// Two demo video slots in one centered row on /demo, between the intro and
// the Demo 1 section; they stack on narrow screens. URLs: DEMO_VIDEO_URLS in src/config.js.
export default function DemoVideoRow() {
  return (
    <div className="mx-auto mt-10 w-full max-w-4xl grid grid-cols-1 gap-4 sm:grid-cols-2" data-demo-video-row>
      {[0, 1].map(i => (
        <VideoSlot
          key={i}
          url={DEMO_VIDEO_URLS[i] || ''}
          title={'Demo video ' + (i + 1)}
          placeholder={'Demo video ' + (i + 1) + ' coming soon'}
          linkLabel={'Watch demo ' + (i + 1)}
        />
      ))}
    </div>
  );
}
