import ColorPickerField from "./ColorPickerField";

export default function GradientControls({
  color1,
  color2,
  onColor1Change,
  onColor2Change,
  onRandomize,
}) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <ColorPickerField
        id="color1"
        label="Color 1"
        value={color1}
        onChange={onColor1Change}
      />
      <ColorPickerField
        id="color2"
        label="Color 2"
        value={color2}
        onChange={onColor2Change}
      />
      <button
        type="button"
        onClick={onRandomize}
        className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700"
      >
        Randomize
      </button>
    </div>
  );
}
