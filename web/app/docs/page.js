import Link from "next/link";

export const metadata = {
  title: "Docs · Background Generator",
  description: "How to use and run the Background Generator",
};

export default function DocsPage() {
  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-12 text-zinc-900">
      <article className="mx-auto flex w-full max-w-3xl flex-col gap-10">
        <header className="flex flex-col gap-4">
          <Link
            href="/"
            className="text-sm font-medium text-zinc-600 underline-offset-4 hover:text-zinc-900 hover:underline"
          >
            ← Back to generator
          </Link>
          <h1 className="text-3xl font-bold tracking-tight">Documentation</h1>
          <p className="text-lg text-zinc-600">
            Background Generator creates CSS linear gradients with a live
            preview. Copy either plain CSS or a Tailwind arbitrary-value class.
          </p>
        </header>

        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold">How to use</h2>
          <ol className="list-decimal space-y-2 pl-5 text-zinc-700">
            <li>Pick Color 1 and Color 2 with the color inputs.</li>
            <li>
              Choose a direction: To right, To left, To top, or To bottom.
            </li>
            <li>Watch the page background and preview update live.</li>
            <li>Use Randomize for two random hex colors.</li>
            <li>Copy the Generated CSS or Tailwind class from the panels.</li>
          </ol>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold">Output formats</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-medium">CSS</h3>
              <pre className="mt-2 overflow-x-auto rounded-lg bg-zinc-900 p-4 font-mono text-sm text-emerald-300">
                background: linear-gradient(to right, #ff0000, #0000ff);
              </pre>
            </div>
            <div>
              <h3 className="font-medium">Tailwind</h3>
              <pre className="mt-2 overflow-x-auto rounded-lg bg-zinc-900 p-4 font-mono text-sm text-emerald-300">
                bg-[linear-gradient(to_right,#ff0000,#0000ff)]
              </pre>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold">Run locally</h2>
          <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 font-mono text-sm text-emerald-300">
            {`cd web
npm install
npm run dev`}
          </pre>
          <p className="text-zinc-700">
            Then open{" "}
            <a
              href="http://localhost:3000"
              className="font-medium underline underline-offset-4"
            >
              http://localhost:3000
            </a>
            . Docs are at{" "}
            <Link href="/docs" className="font-medium underline underline-offset-4">
              /docs
            </Link>
            .
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold">Stack</h2>
          <ul className="list-disc space-y-1 pl-5 text-zinc-700">
            <li>Next.js (App Router)</li>
            <li>React + JavaScript</li>
            <li>Tailwind CSS</li>
          </ul>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold">Built with</h2>
          <p className="text-zinc-700">
            This project was created and developed using the{" "}
            <a
              href="https://cursor.com/docs/cli/overview"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium underline underline-offset-4"
            >
              Cursor CLI
            </a>{" "}
            (<code className="rounded bg-zinc-200 px-1.5 py-0.5 font-mono text-sm">
              agent
            </code>
            ).
          </p>
        </section>
      </article>
    </main>
  );
}
