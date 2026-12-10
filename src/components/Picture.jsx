// Responsive AVIF + WebP image from /public/img/<name>-<width>.(avif|webp).
// width/height are the intrinsic size of the LARGEST variant (keeps layout stable, no shift).
export default function Picture({ name, widths, width, height, sizes, alt, className, loading = 'lazy', fetchPriority, ...rest }) {
  const set = ext => widths.map(w => `/img/${name}-${w}.${ext} ${w}w`).join(', ');
  const largest = Math.max(...widths);
  return (
    <picture>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img src={`/img/${name}-${largest}.webp`} srcSet={set('webp')} sizes={sizes} alt={alt} width={width} height={height}
        loading={loading} decoding="async" fetchPriority={fetchPriority} className={className} {...rest} />
    </picture>
  );
}
