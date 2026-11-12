import { PLAY_URL } from './site';

// Google's own badge artwork (en_badge_web_generic.png from play.google.com),
// unaltered. The file carries Google's required clear space as transparent
// padding: 41px on every side of a 646x250 image, a quarter of the badge height.
// The negative margin lines the visible badge up with the text column while
// that clear space stays reserved around it.
const WIDTH = 646;
const HEIGHT = 250;
const PADDING = 41;

export function PlayBadge({ height = 80 }: { height?: number }) {
  const scale = height / HEIGHT;
  const inset = -Math.round(PADDING * scale);
  return (
    <a
      href={PLAY_URL}
      className="play-badge"
      style={{ marginLeft: inset, marginTop: inset, marginBottom: inset }}
    >
      {/* Static export: no image optimiser, and the PNG is already under 5 KB. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/google-play-badge.png"
        alt="Get it on Google Play"
        width={Math.round(WIDTH * scale)}
        height={height}
      />
    </a>
  );
}
