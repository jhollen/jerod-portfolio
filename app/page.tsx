import { FEATURED, LINKS, PHONE_DISPLAY, SHELF, STACK } from "./constants";
import { Beats, CopyEmail, Reveal, StackList, ThemeToggle, WorkSection } from "./interactive";
import { ProjectSchematic } from "./schematics";

const NAV = [
  { label: "Practice", href: "#practice" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function SunArc({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 110" className={className} fill="none" aria-hidden="true">
      <path d="M8 102a92 92 0 0 1 184 0" stroke="currentColor" strokeWidth="1" />
      <path d="M32 102a68 68 0 0 1 136 0" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      <circle cx="100" cy="52" r="2.4" fill="currentColor" />
    </svg>
  );
}

function Contour() {
  return (
    <div aria-hidden="true" className="text-ochre">
      <svg viewBox="0 0 1200 28" preserveAspectRatio="none" className="block h-7 w-full">
        <path
          d="M0 18 C 140 18 180 7 320 7 S 500 21 660 17 860 6 1020 8 1140 18 1200 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.15"
          vectorEffect="non-scaling-stroke"
          opacity="0.75"
        />
      </svg>
    </div>
  );
}

function ResumeLink({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={LINKS.resume}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}

function Meta({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-hairline py-4">
      <p className="font-mono text-[11px] tracking-[0.16em] text-sage uppercase">{label}</p>
      <div className="mt-1.5 text-[15px] leading-snug text-ink">{children}</div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[90] focus:bg-paper focus:px-3 focus:py-2"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-hairline bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between gap-4 px-5 md:px-8">
          <a href="#top" className="font-display text-lg tracking-tight text-ink">
            Jerod Hollen
          </a>
          <div className="flex items-center gap-3">
            <ResumeLink className="hidden text-sm text-ink-soft underline decoration-ochre/80 underline-offset-4 hover:text-ink sm:inline">
              Resume
            </ResumeLink>
            <ThemeToggle />
          </div>
        </div>
        <nav
          aria-label="Primary"
          className="mx-auto flex max-w-[1120px] gap-5 overflow-x-auto px-5 pb-3 text-sm text-ink-soft md:px-8"
        >
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="whitespace-nowrap hover:text-ink">
              {item.label}
            </a>
          ))}
          <ResumeLink className="whitespace-nowrap hover:text-ink sm:hidden">
            Resume
          </ResumeLink>
        </nav>
      </header>

      <main id="top">
        <section className="relative mx-auto max-w-[1120px] px-5 pt-6 pb-12 md:px-8 md:pt-24 md:pb-24">
          <SunArc className="pointer-events-none absolute top-6 right-4 hidden w-52 text-ochre/70 md:block lg:w-64" />

          <div className="grid items-start gap-y-12 lg:grid-cols-12 lg:gap-x-10">
            <div className="lg:col-span-8 lg:col-start-5">
              <Reveal>
                <p className="font-mono text-[11px] tracking-[0.14em] text-sage uppercase sm:tracking-[0.16em]">
                  <span className="block sm:inline">Solutions Engineer</span>
                  <span className="hidden sm:inline"> & </span>
                  <span className="block sm:inline">Forward Deployed Engineer</span>
                </p>
                <p className="mt-3 text-sm text-ink-soft lg:hidden">
                  Open to remote US and San Diego, California.
                </p>
                <h1 className="mt-3 font-display text-[2.7rem] leading-[0.92] font-medium tracking-[-0.03em] text-ink sm:text-7xl md:mt-4 md:text-8xl">
                  Jerod
                  <span className="mt-1 block">Hollen</span>
                </h1>
                <p className="mt-4 max-w-xl font-display text-[1.4rem] leading-snug text-ink-soft italic md:mt-6 md:text-[1.7rem]">
                  Embedded with the people who have the problem, until the software is actually theirs.
                </p>
                <div className="mt-4 max-w-xl space-y-3 text-[16px] leading-normal text-ink-soft md:mt-6 md:space-y-4 md:text-[17px] md:leading-relaxed">
                  <p>
                    I spent July 2021 through October 2025 at Cloud Security Alliance — junior web developer until August 2022, software engineer after that, on a five-person team. The requests rarely arrived specified.
                  </p>
                  <p>
                    Training, product, and whoever was holding a problem that was still mostly a conversation would show up with it. The work was to make that into an integration, a tool they could run without me, or code that shipped. De facto solutions engineer is the honest name for the seat.
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-3 md:mt-8">
                  <ResumeLink className="inline-flex items-center bg-ink px-5 py-2.5 text-sm text-paper transition-colors hover:bg-sage">
                    Resume
                  </ResumeLink>
                  <a
                    href={LINKS.email}
                    className="inline-flex items-center border border-hairline px-5 py-2.5 text-sm text-ink transition-colors hover:bg-sand"
                  >
                    Email
                  </a>
                  <a
                    href={LINKS.freelance}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-ink underline decoration-ochre/80 underline-offset-4 hover:text-sage"
                  >
                    Half Dollar Hollen
                  </a>
                </div>
              </Reveal>
            </div>

            <aside className="lg:col-span-4 lg:col-start-1 lg:row-start-1 lg:border-r lg:border-hairline lg:pt-2 lg:pr-8">
              <Reveal delay={80}>
                <Meta label="Open to">
                  Remote, United States
                  <br />
                  San Diego, California
                </Meta>
                <Meta label="Cloud Security Alliance">
                  <span className="text-muted">Junior Web Developer</span>
                  <br />
                  Jul 2021 – Aug 2022
                  <span className="mt-2 block text-muted">Software Engineer I</span>
                  Aug 2022 – Oct 2025
                </Meta>
                <Meta label="Certificate">
                  Certificate of Cloud Security Knowledge
                </Meta>
              </Reveal>
            </aside>
          </div>
        </section>

        <Contour />

        <section id="practice" className="scroll-mt-36 border-y border-hairline bg-sand">
          <div className="mx-auto max-w-[1120px] px-5 py-16 md:px-8 md:py-24">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.18em] text-sage uppercase">
                    {FEATURED.index} — Practice
                  </p>
                  <h2 className="mt-3 font-display text-4xl leading-tight text-ink md:text-6xl">
                    {FEATURED.title}
                  </h2>
                </div>
                <a
                  href={FEATURED.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-ink underline decoration-ochre underline-offset-4 hover:text-sage"
                >
                  halfdollarhollen.com
                </a>
              </div>
              <p className="mt-5 max-w-2xl font-display text-xl leading-snug text-ink-soft italic md:text-2xl">
                {FEATURED.summary}
              </p>
            </Reveal>

            <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
              <Reveal className="lg:col-span-5">
                <Beats beats={FEATURED.beats} />
                <div className="mt-6 border-t border-hairline pt-4">
                  <StackList stack={FEATURED.stack} />
                </div>
              </Reveal>
              <Reveal delay={80} className="lg:col-span-7">
                <ProjectSchematic id={FEATURED.id} surface="paper" />
              </Reveal>
            </div>
          </div>
        </section>

        <section id="work" className="scroll-mt-36">
          <div className="mx-auto max-w-[1120px] px-5 py-16 md:px-8 md:py-24">
            <Reveal>
              <p className="font-mono text-[11px] tracking-[0.18em] text-sage uppercase">
                Case studies
              </p>
              <h2 className="mt-3 font-display text-4xl text-ink md:text-6xl">Selected work</h2>
              <p className="mt-4 max-w-xl text-ink-soft">
                Same four beats on every one of these. Where it snagged, what got wired up, what that cost, and who could run it afterward.
              </p>
            </Reveal>
            <div className="mt-10">
              <WorkSection projects={SHELF} />
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-36 border-t border-hairline">
          <div className="mx-auto max-w-[1120px] px-5 py-16 md:px-8 md:py-24">
            <Reveal>
              <p className="font-mono text-[11px] tracking-[0.18em] text-sage uppercase">
                Background
              </p>
              <h2 className="mt-3 font-display text-4xl text-ink md:text-6xl">A kitchen, then the degree.</h2>
            </Reveal>

            <div className="mt-10 grid gap-12 lg:grid-cols-12">
              <Reveal className="space-y-5 text-[17px] leading-relaxed text-ink-soft lg:col-span-6">
                <p>
                  B.S. in Computer Science, Western Washington University, 2022. I was already inside Cloud Security Alliance when I finished — junior web developer from July 2021, software engineer from August 2022, through October 2025. I hold the Certificate of Cloud Security Knowledge.
                </p>
                <p>
                  Before any of that I was a professional sous chef, 2014 to 2022. A full ticket rail teaches you to stay calm, and to translate between the dining room and the kitchen without losing the thread of either.
                </p>
                <p>
                  I would rather ship the dull, legible tool than a clever one the next person cannot run.
                </p>
              </Reveal>

              <Reveal delay={80} className="lg:col-span-5 lg:col-start-8">
                <dl>
                  <div className="grid grid-cols-[92px_1fr] gap-4 border-t border-hairline py-4">
                    <dt className="pt-1 font-mono text-[11px] tracking-wide text-sage">2022</dt>
                    <dd>
                      <p className="font-display text-xl text-ink">B.S. Computer Science</p>
                      <p className="mt-1 text-sm text-muted">Western Washington University</p>
                    </dd>
                  </div>
                  <div className="grid grid-cols-[92px_1fr] gap-4 border-t border-hairline py-4">
                    <dt className="pt-1 font-mono text-[11px] tracking-wide text-sage">CCSK</dt>
                    <dd>
                      <p className="font-display text-xl text-ink">Cloud Security Knowledge</p>
                      <p className="mt-1 text-sm text-muted">Certificate</p>
                    </dd>
                  </div>
                  <div className="grid grid-cols-[92px_1fr] gap-4 border-t border-hairline py-4">
                    <dt className="pt-1 font-mono text-[11px] tracking-wide text-sage">2021–25</dt>
                    <dd>
                      <p className="font-display text-xl text-ink">Cloud Security Alliance</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        Junior Web Developer, Jul 2021 – Aug 2022
                        <br />
                        Software Engineer I, Aug 2022 – Oct 2025
                      </p>
                    </dd>
                  </div>
                  <div className="grid grid-cols-[92px_1fr] gap-4 border-t border-hairline py-4">
                    <dt className="pt-1 font-mono text-[11px] tracking-wide text-sage">2014–22</dt>
                    <dd>
                      <p className="font-display text-xl text-ink">Professional sous chef</p>
                      <p className="mt-1 text-sm text-muted">Before the degree</p>
                    </dd>
                  </div>
                </dl>
              </Reveal>
            </div>

            <Reveal className="mt-14">
              <h3 className="font-mono text-[11px] tracking-[0.18em] text-sage uppercase">In use</h3>
              <ul className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3">
                {STACK.map((item) => (
                  <li
                    key={item}
                    className="border-t border-hairline py-3 font-mono text-[13px] text-ink-soft"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section id="contact" className="scroll-mt-36 border-t border-hairline bg-sand">
          <div className="mx-auto max-w-[1120px] px-5 py-16 md:px-8 md:py-24">
            <Reveal>
              <p className="font-mono text-[11px] tracking-[0.18em] text-sage uppercase">
                Contact
              </p>
              <h2 className="mt-3 max-w-3xl font-display text-4xl leading-tight text-ink md:text-6xl">
                Send the messy version.
              </h2>
              <p className="mt-4 max-w-xl text-ink-soft">
                Solutions and forward-deployed roles. Remote across the United States, or San Diego.
              </p>
            </Reveal>

            <Reveal delay={80} className="mt-10 grid gap-10 md:grid-cols-2">
              <div>
                <a
                  href={LINKS.email}
                  className="font-display text-2xl text-ink underline decoration-ochre decoration-1 underline-offset-4 md:text-3xl"
                >
                  jerod.a.hollen@gmail.com
                </a>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <a href={LINKS.phone} className="text-ink-soft hover:text-ink">
                    {PHONE_DISPLAY}
                  </a>
                  <CopyEmail />
                </div>
              </div>
              <ul className="space-y-3 text-sm">
                <li>
                  <a className="text-ink underline decoration-hairline underline-offset-4 hover:decoration-ochre" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a className="text-ink underline decoration-hairline underline-offset-4 hover:decoration-ochre" href={LINKS.github} target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                </li>
                <li>
                  <a className="text-ink underline decoration-hairline underline-offset-4 hover:decoration-ochre" href={LINKS.portfolio}>
                    jerodhollen.com
                  </a>
                </li>
                <li>
                  <a className="text-ink underline decoration-hairline underline-offset-4 hover:decoration-ochre" href={LINKS.freelance} target="_blank" rel="noopener noreferrer">
                    halfdollarhollen.com
                  </a>
                </li>
                <li>
                  <ResumeLink className="text-ink underline decoration-hairline underline-offset-4 hover:decoration-ochre">
                    Resume
                  </ResumeLink>
                </li>
              </ul>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-hairline">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-4 px-5 py-6 md:px-8">
          <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
            © 2026 Jerod Hollen
          </p>
          <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
            Remote US · San Diego
          </p>
          <SunArc className="h-8 w-16 text-ochre" />
        </div>
      </footer>

    </div>
  );
}
