export function GrainOverlay() {
  const noiseSvg = encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220" viewBox="0 0 220 220"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch"/></filter><rect width="220" height="220" filter="url(#n)" opacity="1"/></svg>`
  );

  return (
    <div
      aria-hidden="true"
      className="grain-overlay"
      style={{
        backgroundImage: `url("data:image/svg+xml,${noiseSvg}")`,
      }}
    />
  );
}
