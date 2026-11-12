/**
 * A drawn phone: a dark bezel, a camera dot and a real app screen inside it.
 * The screens are 540x1080 WebP files made by scripts/make-screens.mjs.
 */
export function Phone({ screen, alt, eager = false }: { screen: string; alt: string; eager?: boolean }) {
  return (
    <div className="phone">
      {/* Static export: no image optimiser, and the files are already sized. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/screens/${screen}.webp`}
        alt={alt}
        width={540}
        height={1080}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </div>
  );
}
