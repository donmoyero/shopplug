import type { ReactNode } from "react";
import { LEGAL } from "@/lib/legal";

export type LegalSection = { heading: string; body: ReactNode };

/** Shared layout for the legal pages: a title, the date, and numbered sections. */
export default function LegalPage({ eyebrow, title, intro, sections }: { eyebrow: string; title: string; intro: string; sections: LegalSection[] }) {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20 lg:px-10">
      <p className="label-tag text-slate">{eyebrow}</p>
      <h1 className="mt-3 font-display text-4xl lg:text-5xl">{title}</h1>
      <p className="mt-3 text-sm text-slateLight">Last updated {LEGAL.updated}</p>
      <p className="mt-8 text-lg leading-relaxed text-slate">{intro}</p>
      <div className="mt-12 space-y-10">
        {sections.map((s, i) => (
          <section key={s.heading}>
            <h2 className="font-display text-2xl">{i + 1}. {s.heading}</h2>
            <div className="mt-3 space-y-3 leading-relaxed text-slate">{s.body}</div>
          </section>
        ))}
      </div>
    </main>
  );
}
