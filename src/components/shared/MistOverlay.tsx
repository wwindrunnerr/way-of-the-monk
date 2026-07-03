export function MistOverlay() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="mist-layer mist-layer-one" />
      <div className="mist-layer mist-layer-two" />
    </div>
  );
}