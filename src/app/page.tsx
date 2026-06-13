import Link from "next/link";
import { projects, owner, services } from "@/lib/projects";

export default function Home() {
  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5">
          <span className="font-semibold tracking-tight">Michael Ojiemeke</span>
          <nav className="hidden items-center gap-7 text-sm text-muted sm:flex">
            <a href="#work" className="hover:text-foreground">Work</a>
            <a href="#services" className="hover:text-foreground">Services</a>
            <a href="#about" className="hover:text-foreground">About</a>
          </nav>
          <a href={owner.upwork} target="_blank" rel="noreferrer" className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand">
            Hire me
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-grid [mask-image:linear-gradient(to_bottom,white,transparent_80%)]" />
          <div className="absolute inset-0 bg-radial" />
          <div className="relative mx-auto max-w-5xl px-5 pt-24 pb-16 sm:pt-32">
            <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Available for new projects
            </div>
            <h1 className="animate-fade-up mt-5 max-w-3xl text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
              I build <span className="bg-gradient-to-r from-brand to-accent bg-clip-text text-transparent">production SaaS</span> with Claude Code
            </h1>
            <p className="animate-fade-up mt-5 max-w-xl text-pretty text-lg text-muted">{owner.blurb}</p>
            <div className="animate-fade-up mt-8 flex flex-wrap gap-3">
              <a href="#work" className="rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand">
                See my work →
              </a>
              <a href={`mailto:${owner.email}`} className="rounded-xl border border-border bg-card px-6 py-3 text-sm font-semibold transition hover:bg-surface">
                Get in touch
              </a>
            </div>
            <div className="animate-fade-up mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted">
              <Stat n="3" l="live SaaS demos" />
              <Stat n="100%" l="TypeScript, typed end-to-end" />
              <Stat n="1-click" l="Vercel deploys" />
            </div>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="mx-auto max-w-5xl px-5 py-20">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-muted">Selected work</h2>
          <p className="mt-2 max-w-xl text-2xl font-semibold tracking-tight sm:text-3xl">
            Three SaaS products, built and deployed to production standard.
          </p>

          <div className="mt-10 space-y-6">
            {projects.map((p) => (
              <div key={p.slug} className="group grid gap-6 rounded-2xl border border-border bg-card p-6 transition hover:border-brand/40 sm:grid-cols-[1.1fr_1fr] sm:p-8">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: p.accent }} />
                    <span className="text-xs font-medium uppercase tracking-wide text-muted">{p.category}</span>
                  </div>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight">{p.name}</h3>
                  <p className="text-sm text-muted">{p.tagline}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{p.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <span key={s} className="rounded-full bg-surface px-2.5 py-1 text-xs text-muted">{s}</span>
                    ))}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <a href={p.live} target="_blank" rel="noreferrer" className="rounded-lg px-4 py-2 text-sm font-semibold text-white transition" style={{ background: p.accent }}>
                      Live demo →
                    </a>
                    <Link href={`/work/${p.slug}`} className="rounded-lg border border-border px-4 py-2 text-sm font-semibold transition hover:bg-surface">
                      Case study
                    </Link>
                    <a href={p.source} target="_blank" rel="noreferrer" className="rounded-lg border border-border px-4 py-2 text-sm font-semibold transition hover:bg-surface">
                      Source
                    </a>
                  </div>
                </div>

                {/* Visual */}
                <div className="relative overflow-hidden rounded-xl border border-border bg-surface p-5" style={{ background: `linear-gradient(135deg, ${p.accent}14, transparent)` }}>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-border" />
                    <span className="h-2.5 w-2.5 rounded-full bg-border" />
                    <span className="h-2.5 w-2.5 rounded-full bg-border" />
                  </div>
                  <div className="mt-4 space-y-2">
                    <div className="h-3 w-2/3 rounded-full" style={{ background: `${p.accent}66` }} />
                    <div className="h-3 w-1/2 rounded-full bg-border" />
                    <div className="mt-4 grid grid-cols-3 gap-2">
                      {[0, 1, 2].map((i) => (
                        <div key={i} className="rounded-lg border border-border bg-card p-3">
                          <div className="h-2 w-8 rounded-full bg-border" />
                          <div className="mt-2 h-3 w-10 rounded-full" style={{ background: `${p.accent}66` }} />
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 flex h-16 items-end gap-1.5 rounded-lg border border-border bg-card p-3">
                      {[40, 65, 50, 80, 70, 95].map((h, i) => (
                        <div key={i} className="flex-1 rounded-t" style={{ height: `${h}%`, background: `${p.accent}99` }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Services */}
        <section id="services" className="border-y border-border bg-card">
          <div className="mx-auto max-w-5xl px-5 py-20">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-muted">What I do</h2>
            <p className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Ways I can help your business</p>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {services.map((s) => (
                <div key={s.title} className="rounded-2xl border border-border bg-surface p-6">
                  <h3 className="font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About / CTA */}
        <section id="about" className="mx-auto max-w-5xl px-5 py-20">
          <div className="rounded-3xl border border-brand/30 bg-gradient-to-br from-surface to-card p-8 sm:p-12">
            <h2 className="max-w-2xl text-2xl font-semibold tracking-tight sm:text-3xl">
              {owner.role}
            </h2>
            <p className="mt-4 max-w-2xl text-muted">
              I help founders and teams go from idea to a working, attractive, deployable product — and I take
              half-built or AI-generated apps the last mile to production. Every project ships with clean, typed
              code, a live URL, and a clear walkthrough so your team knows exactly what they have.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={owner.upwork} target="_blank" rel="noreferrer" className="rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand">
                Hire me on Upwork →
              </a>
              <a href={`mailto:${owner.email}`} className="rounded-xl border border-border bg-card px-6 py-3 text-sm font-semibold transition hover:bg-surface">
                {owner.email}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {owner.name}</span>
          <span>Built with Next.js &amp; Claude Code · Demo products</span>
        </div>
      </footer>
    </>
  );
}

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div>
      <span className="text-xl font-semibold text-foreground">{n}</span> <span>{l}</span>
    </div>
  );
}
