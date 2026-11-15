import { PLAY_URL } from './site';

// Google's own badge artwork (en_badge_web_generic.png from play.google.com),
// unaltered. The file carries Google's required clear space as transparent
// padding: 41px on every side of a 646x250 image, a quarter of the badge height.
const WIDTH = 646;
const HEIGHT = 250;
const PADDING = 41;

/**
 * `height` is the height of the whole image, clear space included; the visible
 * badge is about two thirds of it. By default a negative margin lines the
 * visible badge up with the text column while the clear space stays reserved
 * around it. `flush` drops that, for use inside a bar that centres the badge.
 */
export function PlayBadge({
  alt = 'Get it on Google Play',
  height = 80,
  flush = false,
}: {
  /** The badge artwork is Google's English one; the alt text follows the page. */
  alt?: string;
  height?: number;
  flush?: boolean;
}) {
  const scale = height / HEIGHT;
  const inset = -Math.round(PADDING * scale);
  return (
    <a
      href={PLAY_URL}
      className="play-badge"
      style={flush ? { marginBlock: inset, marginRight: inset } : { marginLeft: inset, marginBlock: inset }}
    >
      {/* Static export: no image optimiser, and the PNG is already under 5 KB. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/google-play-badge.png"
        alt={alt}
        width={Math.round(WIDTH * scale)}
        height={height}
      />
    </a>
  );
}
