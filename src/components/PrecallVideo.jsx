import VideoSlot from './VideoSlot.jsx';
import { PRECALL_VIDEO_URL } from '../config.js';

// Pre-call video on /assessment/book, between the facts row and the Google
// Calendar embed. Shows "Pre-call video coming soon" while PRECALL_VIDEO_URL
// (src/config.js) is empty.
export default function PrecallVideo() {
  return (
    <VideoSlot
      url={PRECALL_VIDEO_URL}
      title="Pre-call video from Kairui"
      placeholder="Pre-call video coming soon"
      placeholderNote="This space is reserved for Kairui’s pre-call video."
      linkLabel="Watch the pre-call video"
      className="mt-6"
    />
  );
}
