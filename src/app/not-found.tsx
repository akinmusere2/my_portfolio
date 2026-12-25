import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg)] px-6 text-center text-[var(--fg)]">
      <p className="font-mono text-xs tracking-[0.22em] uppercase text-[var(--fg-muted)]">
        404 · Page Missing
      </p>
      <h1 className="mt-4 font-display text-6xl font-semibold tracking-[-0.04em] md:text-8xl">
        Lost in <span className="font-serif font-normal italic">whitespace.</span>
      </h1>
      <p className="mt-5 max-w-md text-sm text-[var(--fg-muted)]">
        The case study or page you&apos;re looking for doesn&apos;t exist — return to the curated gallery.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--fg)] px-6 py-3 text-xs font-medium text-[var(--bg)] transition-opacity hover:opacity-90"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Portfolio</span>
      </Link>
    </main>
  );
}
