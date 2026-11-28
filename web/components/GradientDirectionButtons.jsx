import { GRADIENT_DIRECTIONS } from "@/lib/gradient";

export default function GradientDirectionButtons({ direction, onDirectionChange }) {
  return (
    <div
      className="flex flex-wrap items-center justify-center gap-2"
      role="group"
      aria-label="Gradient direction"
    >
      {GRADIENT_DIRECTIONS.map((item) => {
        const isActive = direction === item.id;

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onDirectionChange(item.id)}
            aria-pressed={isActive}
            className={
              isActive
                ? "rounded-md bg-zinc-900 px-3 py-2 text-sm font-medium text-white"
                : "rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm font-medium text-zinc-800 transition hover:bg-zinc-100"
            }
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
