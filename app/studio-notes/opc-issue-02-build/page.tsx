import type { Metadata } from "next";
import Link from "next/link";
import {
  essayBlocks,
  essayDek,
  essayTitle,
  type Span,
} from "@/lib/essays/opc-issue-02";

const route = "/studio-notes/opc-issue-02-build";
const dir = "/studio-notes/opc-02/";

export const metadata: Metadata = {
  title: `${essayTitle} · Meow Creative Haus`,
  description:
    "How Meow Creative Haus built OPC Issue 02: a 173-second vertical studio release rendered entirely in code, five client windows, a meme layer from a 5,000-template index, and the rules it left behind.",
  alternates: { canonical: route },
  openGraph: {
    title: essayTitle,
    description: essayDek,
    type: "article",
    url: route,
    publishedTime: "2026-11-30T00:00:00.000Z",
    authors: ["Vismay Hegde"],
    images: [`${dir}cover.webp`],
  },
};

function Text({ x }: { x: Span[] }) {
  return (
    <>
      {x.map((s, i) => (s.b ? <strong key={i}>{s.t}</strong> : <span key={i}>{s.t}</span>))}
    </>
  );
}

function Shot({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="overflow-hidden border border-surface-border bg-[#0a0a0a]">
      <img
        src={`${dir}${src}.webp`}
        alt={alt}
        width={720}
        height={1280}
        className="block h-auto w-full"
        loading="lazy"
      />
    </div>
  );
}

export default function OpcIssue02Build() {
  return (
    <main className="min-h-screen bg-[#f7f5ed] text-[#182623]">
      <div className="fixed inset-x-0 top-0 z-40 h-24 bg-[#0a0a0a]" aria-hidden="true" />
      <div className="mx-auto max-w-[900px] px-6 pb-24 pt-32 md:px-10 md:pt-44">
        <Link
          href="/studio-notes"
          className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#4b716a] hover:text-[#157e73]"
        >
          ← studio notes
        </Link>

        <article className="mt-12">
          <header className="max-w-[760px]">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#157e73]">
              studio notes · issue 02 · 30 november 2026
            </p>
            <h1 className="mt-5 font-sans text-[clamp(2.4rem,7vw,5rem)] font-bold leading-[0.95] tracking-[-0.05em] text-[#182623]">
              {essayTitle}
            </h1>
            <p className="mt-7 max-w-[620px] font-serif text-xl leading-relaxed text-[#4b716a]">
              {essayDek}
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6d7b76]">
              by vismay hegde · meow creative haus
            </p>
          </header>

          <figure className="mx-auto my-10 max-w-[420px] md:my-14">
            <video
              className="block h-auto w-full border border-surface-border bg-[#0a0a0a]"
              src="/work-media/opc-issue-02-haus-os-173s-720p30-v06.mp4"
              poster="/work-media/opc-issue-02-haus-os-poster.webp"
              controls
              playsInline
              preload="none"
              width={720}
              height={1280}
            />
            <figcaption className="mt-3 text-xs leading-relaxed text-text-dim">
              OPC Issue 02 · Haus OS cut · 2:53 · 9:16 (also in the{" "}
              <Link href="/lab#opc-issue-02" className="underline">
                Lab
              </Link>
              )
            </figcaption>
          </figure>

          <div className="article-copy font-serif text-[1.1rem] leading-[1.85] text-[#263b36] md:text-[1.18rem]">
            {essayBlocks.map((b, i) => {
              switch (b.k) {
                case "h2":
                  return (
                    <h2 key={i}>
                      <Text x={b.x} />
                    </h2>
                  );
                case "h3":
                  return (
                    <h3 key={i}>
                      <Text x={b.x} />
                    </h3>
                  );
                case "p":
                  return (
                    <p key={i}>
                      <Text x={b.x} />
                    </p>
                  );
                case "ul":
                case "ol": {
                  const L = b.k;
                  return (
                    <L key={i}>
                      {b.i.map((it, j) => (
                        <li key={j}>
                          <Text x={it} />
                        </li>
                      ))}
                    </L>
                  );
                }
                case "fig":
                  return (
                    <figure key={i} className="mx-auto my-10 max-w-[360px] md:my-12">
                      <Shot src={b.a} alt={b.aa} />
                      <figcaption className="mt-3 font-sans text-xs leading-relaxed text-text-dim">
                        {b.c}
                      </figcaption>
                    </figure>
                  );
                case "fig2":
                  return (
                    <figure key={i} className="my-10 md:my-12">
                      <div className="grid grid-cols-2 gap-3 md:gap-5">
                        <Shot src={b.a} alt={b.aa} />
                        <Shot src={b.b} alt={b.ba} />
                      </div>
                      <figcaption className="mt-3 font-sans text-xs leading-relaxed text-text-dim">
                        {b.c}
                      </figcaption>
                    </figure>
                  );
              }
            })}
          </div>
        </article>
      </div>
      <style>{`.article-copy h2{font-family:Poppins,system-ui,sans-serif;font-weight:700;font-size:clamp(1.65rem,3vw,2.25rem);line-height:1.15;letter-spacing:-.03em;margin:4rem 0 1.35rem;color:#182623}.article-copy h3{font-family:Poppins,system-ui,sans-serif;font-weight:700;font-size:clamp(1.2rem,2.2vw,1.45rem);line-height:1.25;letter-spacing:-.02em;margin:2.75rem 0 1rem;color:#182623}.article-copy p{margin:1.15rem 0}.article-copy h2+p,.article-copy h3+p{margin-top:0}.article-copy ul,.article-copy ol{margin:1.15rem 0;padding-left:1.4rem}.article-copy ul{list-style:disc}.article-copy ol{list-style:decimal}.article-copy li{margin:.55rem 0}.article-copy strong{color:#182623;font-weight:700}`}</style>
    </main>
  );
}
