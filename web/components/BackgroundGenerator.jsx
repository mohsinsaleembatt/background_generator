"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  buildLinearGradientCss,
  buildLinearGradientValue,
  buildTailwindGradientClass,
  randomHexColor,
} from "@/lib/gradient";
import CssOutputPanel from "./CssOutputPanel";
import GradientControls from "./GradientControls";
import GradientDirectionButtons from "./GradientDirectionButtons";
import GradientPreview from "./GradientPreview";

export default function BackgroundGenerator() {
  const [color1, setColor1] = useState("#ff0000");
  const [color2, setColor2] = useState("#0000ff");
  const [direction, setDirection] = useState("to right");

  const cssText = useMemo(
    () => buildLinearGradientCss(color1, color2, direction),
    [color1, color2, direction],
  );
  const tailwindText = useMemo(
    () => buildTailwindGradientClass(color1, color2, direction),
    [color1, color2, direction],
  );
  const gradientValue = useMemo(
    () => buildLinearGradientValue(color1, color2, direction),
    [color1, color2, direction],
  );

  function handleRandomize() {
    setColor1(randomHexColor());
    setColor2(randomHexColor());
  }

  return (
    <main
      className="flex min-h-screen flex-col items-center px-6 py-12 transition-[background] duration-300"
      style={{ background: gradientValue }}
    >
      <div className="flex w-full max-w-3xl flex-col gap-8 rounded-2xl bg-white/90 p-8 shadow-lg backdrop-blur">
        <div className="flex flex-col items-center gap-2">
          <h1 className="text-center text-3xl font-bold tracking-tight text-zinc-900">
            Universal Background Generator
          </h1>
          <Link
            href="/docs"
            className="text-sm font-medium text-zinc-600 underline-offset-4 hover:text-zinc-900 hover:underline"
          >
            Docs
          </Link>
        </div>

        <GradientControls
          color1={color1}
          color2={color2}
          onColor1Change={setColor1}
          onColor2Change={setColor2}
          onRandomize={handleRandomize}
        />

        <GradientDirectionButtons
          direction={direction}
          onDirectionChange={setDirection}
        />

        <GradientPreview gradientValue={gradientValue} />

        <CssOutputPanel cssText={cssText} tailwindText={tailwindText} />
      </div>
    </main>
  );
}
