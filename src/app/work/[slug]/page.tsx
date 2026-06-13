import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, owner } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p
    ? { title: `${p.name} — Case study | ${owner.name}`, description: p.summary }
    : {};
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <main className="flex-1">
      <div className="border-b border-border" style={{ background: `linear-gradient(180deg, ${p.accent}14, transparent)` }}>
        <div className="mx-auto max-w-3xl px-5 py-12">
          <Link href="/#work" className="text-sm text-muted hover:text-foreground">← Back to work</Link>
          <div className="mt-6 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: p.accent }} />
            <span className="text-xs font-medium uppercase tracking-wide text-muted">{p.category}</span>
          </div>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight">{p.name}</h1>
          <p className="mt-2 text-lg text-muted">{p.tagline}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <a href={p.live} target="_blank" rel="noreferrer" className="rounded-lg px-4 py-2 text-sm font-semibold text-white" style={{ background: p.accent }}>
              Open live demo →
            </a>
            <a href={p.source} target="_blank" rel="noreferrer" className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold transition hover:bg-surface">
              View source
            </a>
          </div>
        </div>
      </div>

      <article className="mx-auto max-w-3xl px-5 py-12">
        <Section title="The problem">
          <p className="text-muted">{p.problem}</p>
        </Section>

        <Section title="What I built">
          <ul className="space-y-2.5">
            {p.build.map((b) => (
              <li key={b} className="flex items-start gap-2.5 text-muted">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: p.accent }} />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="The interesting part">
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="font-semibold">{p.highlight.title}</h3>
            <p className="mt-2 text-muted">{p.highlight.body}</p>
          </div>
        </Section>

        <Section title="Stack">
          <div className="flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <span key={s} className="rounded-full border border-border bg-surface px-3 py-1 text-sm text-muted">{s}</span>
            ))}
          </div>
        </Section>

        <Section title="How Claude Code helped">
          <p className="text-muted">
            I used Claude Code to move from an empty repository to a deployable, fully typed product fast —
            designing the architecture, generating consistent components against a shared design system, and
            wiring up the core logic. Senior engineering judgement on the decisions; Claude Code on the velocity.
          </p>
        </Section>

        <div className="mt-12 rounded-3xl border border-brand/30 bg-gradient-to-br from-surface to-card p-8 text-center">
          <h2 className="text-2xl font-semibold tracking-tight">Want something like {p.name} for your business?</h2>
          <p className="mx-auto mt-2 max-w-md text-muted">I can design and ship your SaaS MVP or AI feature — deployed and yours.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href={owner.upwork} target="_blank" rel="noreferrer" className="rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand">
              Hire me on Upwork →
            </a>
            <Link href="/#work" className="rounded-xl border border-border bg-card px-6 py-3 text-sm font-semibold transition hover:bg-surface">
              See other projects
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-widest text-muted">{title}</h2>
      {children}
    </section>
  );
}
