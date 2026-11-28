export const GRADIENT_DIRECTIONS = [
  { id: "to right", label: "To right", tailwind: "to_right" },
  { id: "to left", label: "To left", tailwind: "to_left" },
  { id: "to top", label: "To top", tailwind: "to_top" },
  { id: "to bottom", label: "To bottom", tailwind: "to_bottom" },
];

export function randomHexColor() {
  const hex = Math.floor(Math.random() * 0xffffff)
    .toString(16)
    .padStart(6, "0");
  return `#${hex}`;
}

function getDirectionMeta(direction) {
  return (
    GRADIENT_DIRECTIONS.find((item) => item.id === direction) ??
    GRADIENT_DIRECTIONS[0]
  );
}

export function buildLinearGradientCss(color1, color2, direction = "to right") {
  const { id } = getDirectionMeta(direction);
  return `background: linear-gradient(${id}, ${color1}, ${color2});`;
}

export function buildLinearGradientValue(color1, color2, direction = "to right") {
  const { id } = getDirectionMeta(direction);
  return `linear-gradient(${id}, ${color1}, ${color2})`;
}

export function buildTailwindGradientClass(
  color1,
  color2,
  direction = "to right",
) {
  const { tailwind } = getDirectionMeta(direction);
  return `bg-[linear-gradient(${tailwind},${color1},${color2})]`;
}
