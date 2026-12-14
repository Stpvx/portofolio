import Image from "next/image";
import SceneWrapper from "@/components/canvas/SceneWrapper";
import { Nav } from "@/components/Nav";
import { Preloader } from "@/components/Preloader";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ProjectStage } from "@/components/ProjectStage";
import { Gallery } from "@/components/Gallery";
import { MotionStrip } from "@/components/MotionStrip";
import { Certificates } from "@/components/Certificates";
import { CopyEmail } from "@/components/CopyEmail";
import { profile } from "@/data/profile";
import { site } from "@/data/site";
import { works, motionWorks, awardWork } from "@/data/works";
import { projects } from "@/data/projects";

/** Small shared heading block for each section. */
function SectionHeading({ index, title, serif }: { index: string; title: string; serif?: string }) {
  return (
    <div data-reveal className="mb-8 flex items-end justify-between gap-4 border-b border-paper/10 pb-4">
      <div className="flex items-baseline gap-3 md:gap-5">
        <span className="meta text-muted">{index}</span>
        <h2 className="display text-[clamp(2.2rem,7vw,5rem)] leading-[0.9] text-paper">
          {title}
          {serif && <span className="serif ml-2 text-[0.55em] italic text-signal">{serif}</span>}
        </h2>
      </div>
    </div>
  );
}

export default function Home() {
  const heroPortrait = "/hero/hero-banner.webp";

  return (
    <>
      <Preloader />
      <SmoothScroll />
      <SceneWrapper />
      <Nav />

      <main id="top" className="relative z-10">
        {/* HERO */}
        <section className="grain relative flex min-h-[100svh] flex-col justify-between px-5 pb-24 pt-20 md:px-8 md:pb-10 md:pt-28">
          <div className="flex items-baseline justify-between gap-4">
            <span className="meta uppercase text-muted md:hidden">{profile.location}</span>
            <span className="meta uppercase hidden text-muted md:inline">
              {profile.location} · Portfolio 2026
            </span>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-end">
            <div>
              <p className="serif mb-3 text-[clamp(1rem,2.4vw,1.5rem)] italic text-signal">
                Creative Technologist
              </p>
              <h1 className="display text-[clamp(3.6rem,14vw,11rem)] leading-[0.82] tracking-[-0.02em] text-paper">
                Stephen
                <br />
                Jonathan
                <br />
                Onggowarsito
              </h1>
              <p className="mt-5 max-w-[36ch] text-sm leading-relaxed text-paper/80 md:text-base">
                Building brands, interfaces and images from Surabaya, Indonesia. ISB at Universitas Ciputra.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#work"
                  className="meta uppercase inline-flex min-h-11 items-center border border-signal bg-signal px-5 text-ink transition-colors hover:bg-transparent hover:text-signal"
                >
                  View Work
                </a>
                <a
                  href="#contact"
                  className="meta uppercase inline-flex min-h-11 items-center border border-paper/30 bg-[#11131A] px-5 text-paper transition-colors hover:border-signal hover:text-signal"
                >
                  Contact ↗
                </a>
              </div>
            </div>

            {/* Grain-treated portrait card */}
            <figure className="relative aspect-[4/5] w-full max-w-sm justify-self-start overflow-hidden border border-paper/15 lg:justify-self-end">
              <Image
                src={heroPortrait}
                alt="Portrait of Stephen Jonathan"
                fill
                sizes="(max-width: 1024px) 80vw, 380px"
                className="object-cover grayscale-[0.15]"
                priority
              />
              <div className="grain absolute inset-0 opacity-40" aria-hidden="true" />
              <figcaption className="meta absolute bottom-0 left-0 right-0 flex items-center justify-between bg-ink/70 px-3 py-2 uppercase text-paper backdrop-blur-sm">
                <span>Surabaya, ID</span>
                <span className="text-signal">Portrait</span>
              </figcaption>
            </figure>
          </div>

          <div className="mt-10 flex items-baseline justify-between gap-4">
            <span className="meta uppercase text-muted">Scroll to explore</span>
            <span className="meta uppercase text-muted">↓</span>
          </div>
        </section>

        {/* 01 LIVE WEB PROJECTS */}
        <section id="web-projects" className="px-5 py-20 md:px-8 md:py-28">
          <SectionHeading index="01" title="Live" serif="Web Projects" />
          <p data-reveal className="mb-8 max-w-prose text-sm text-muted">
            Three deployed sites, embedded live. Switch the frame between desktop and mobile, or open each one in a new tab.
          </p>
          <ProjectStage projects={projects} />
        </section>

        {/* 02 SELECTED WORK */}
        <section id="work" className="px-5 py-20 md:px-8 md:py-28">
          <SectionHeading index="02" title="Selected" serif="Work" />
          <Gallery works={works} award={awardWork} />
        </section>

        {/* 03 MOTION REEL */}
        <section id="motion" className="py-20 md:py-28">
          <div className="px-5 md:px-8">
            <SectionHeading index="03" title="Motion" serif="Reel" />
          </div>
          <MotionStrip works={motionWorks} />
        </section>

        {/* 04 EXPERIENCE */}
        <section id="experience" className="px-5 py-20 md:px-8 md:py-28">
          <SectionHeading index="04" title="Experience" serif="& Education" />
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <h3 data-reveal className="meta mb-3 uppercase text-signal">Experience</h3>
              <ol className="border-t border-paper/10">
                {profile.experience.map((e) => (
                  <li key={`${e.role}-${e.org}`} data-reveal className="grid gap-1 border-b border-paper/10 py-4 md:grid-cols-[1fr_auto] md:items-baseline md:gap-6">
                    <div>
                      <p className="font-display text-lg uppercase leading-tight text-paper">{e.role}</p>
                      <p className="meta uppercase text-muted">{e.org}</p>
                    </div>
                    <span className="meta uppercase text-muted md:text-right">{e.period}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h3 data-reveal className="meta mb-3 uppercase text-signal">Education</h3>
              <ol className="border-t border-paper/10">
                {profile.education.map((e) => (
                  <li key={e.school} data-reveal className="border-b border-paper/10 py-4">
                    <p className="font-display text-lg uppercase leading-tight text-paper">{e.school}</p>
                    <p className="meta uppercase text-muted">{e.degree}</p>
                    <p className="meta uppercase text-muted">{e.period}</p>
                    {e.note && <p className="meta uppercase text-signal">{e.note}</p>}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 05 CREDENTIALS */}
        <section id="credentials" className="px-5 py-20 md:px-8 md:py-28">
          <SectionHeading index="05" title="Credentials" serif="& Honors" />
          <div data-reveal className="mb-10 grid gap-3 md:grid-cols-3">
            {profile.honors.map((h) => (
              <div key={h.title} className="border border-paper/15 p-4">
                <p className="meta uppercase text-signal">{h.year ?? "Honor"}</p>
                <p className="mt-1 font-display text-base uppercase leading-tight text-paper">{h.title}</p>
                <p className="meta mt-1 uppercase text-muted">{h.issuer}</p>
              </div>
            ))}
          </div>
          <Certificates />

          {/* Hybrid stack matrix */}
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            <div data-reveal>
              <h3 className="meta mb-3 border-b border-paper/10 pb-2 uppercase text-signal">Engineering</h3>
              <div className="flex flex-wrap gap-x-3 gap-y-1.5">
                {profile.stack.engineering.map((s) => (
                  <span key={s} className="meta uppercase text-paper">{s}</span>
                ))}
              </div>
            </div>
            <div data-reveal>
              <h3 className="meta mb-3 border-b border-paper/10 pb-2 uppercase text-signal">Creative</h3>
              <div className="flex flex-wrap gap-x-3 gap-y-1.5">
                {profile.stack.creative.map((s) => (
                  <span key={s} className="meta uppercase text-paper">{s}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 06 CONTACT */}
        <footer id="contact" className="border-t border-paper/10 px-5 pb-28 pt-20 md:px-8 md:pb-16 md:pt-28">
          <p className="serif mb-3 text-[clamp(1rem,2.4vw,1.4rem)] italic text-signal">Available for work</p>
          <h2 className="display max-w-[14ch] text-[clamp(2.6rem,11vw,8rem)] leading-[0.85] text-paper">
            Let&rsquo;s build something.
          </h2>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <CopyEmail email={site.email} />
            <a
              href={`mailto:${site.email}`}
              className="meta uppercase inline-flex min-h-12 items-center border border-paper/30 px-5 text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink"
            >
              Email ↗
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="meta uppercase inline-flex min-h-12 items-center border border-paper/30 px-5 text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink"
            >
              LinkedIn ↗
            </a>
          </div>
          <div className="mt-12 flex flex-wrap items-baseline justify-between gap-3 border-t border-paper/10 pt-4">
            <span className="meta uppercase text-muted">{profile.name} · 2026</span>
            <span className="meta uppercase text-muted">{profile.location}</span>
            <a href="#top" className="meta uppercase text-muted hover:text-paper">Back to top ↑</a>
          </div>
        </footer>
      </main>
    </>
  );
}
