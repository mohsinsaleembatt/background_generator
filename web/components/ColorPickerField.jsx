export default function ColorPickerField({ id, label, value, onChange }) {
  return (
    <label htmlFor={id} className="flex items-center gap-3 text-sm font-medium text-zinc-800">
      <span>{label}</span>
      <input
        id={id}
        type="color"
        name={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-10 w-14 cursor-pointer rounded border border-zinc-300 bg-white p-1"
      />
      <span className="font-mono text-xs uppercase text-zinc-500">{value}</span>
    </label>
  );
}
