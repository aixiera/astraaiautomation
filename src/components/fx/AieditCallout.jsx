// Hand-drawn style caption that points at the homepage "Explore AI video editing" button.
// Motion is CSS-only; prefers-reduced-motion freezes it in the resting pose.
export default function AieditCallout() {
  return (
    <p className="aiedit-callout">
      <span className="aiedit-callout__stage">
        <span className="aiedit-callout__arrow" aria-hidden="true">←</span>
        <span className="aiedit-callout__copy">
          <span className="aiedit-callout__line">lack time & budget</span>
          <span className="aiedit-callout__line">to edit video?</span>
        </span>
      </span>
    </p>
  );
}
