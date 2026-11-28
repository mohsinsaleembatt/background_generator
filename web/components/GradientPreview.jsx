export default function GradientPreview({ gradientValue }) {
  return (
    <div
      className="h-56 w-full rounded-lg border border-zinc-200 shadow-inner"
      style={{ background: gradientValue }}
      aria-label="Live gradient preview"
    />
  );
}
