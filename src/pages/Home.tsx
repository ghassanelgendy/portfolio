import { Link } from "react-router-dom";
import TiltCard from "../components/ui/TiltCard";

export default function Home() {
  return (
    <div className="space-y-16 pb-16">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-hero-grid p-6 shadow-2xl shadow-black/30 sm:p-10">
        <div className="pointer-events-none absolute -left-24 top-4 h-60 w-60 rounded-full bg-sky-500/30 blur-3xl" />
        <div className="pointer-events-none absolute right-10 top-10 h-72 w-72 rounded-full bg-sky-400/20 blur-3xl" />
        <div className="relative flex flex-col gap-8">
          <div className="flex flex-col gap-6 text-center lg:text-left">
            <div className="inline-flex w-fit items-center gap-2 self-center rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-200 lg:self-start">
              Cloud & DevOps Engineer
              <span className="rounded-full bg-sky-500/20 px-2 py-1 text-[10px] font-semibold text-sky-100">
                Available
              </span>
            </div>
            <div className="space-y-4">
              <h1 className="text-3xl font-bold leading-tight text-slate-50 sm:text-4xl lg:text-[44px]">
                Building resilient cloud experiences that feel as smooth as they deploy.
              </h1>
              <p className="mx-auto max-w-3xl text-lg text-slate-300 lg:mx-0">
                Welcome to my world—every project starts with a vision and grows block by block into something extraordinary. I engineer
                reliable platforms, orchestrate automation, and design interfaces that move with purpose.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Link
                aria-label="View build gallery"
                to="/projects"
                className="rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-[#050b16] shadow-glow-sky transition hover:-translate-y-[1px]"
              >
                View Build Gallery
              </Link>
              <Link
                aria-label="Start a project conversation"
                to="/contact"
                className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-sky-400/60 hover:bg-white/10"
              >
                Let&apos;s talk about your project
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <TiltCard className="p-4">
                <div className="text-sm text-slate-400">Current Focus</div>
                <p className="mt-2 text-base text-slate-100">AWS Solutions Architect Associate (SAA-C03) prep and hands-on labs.</p>
              </TiltCard>
              <TiltCard className="p-4">
                <div className="text-sm text-slate-400">Specialty</div>
                <p className="mt-2 text-base text-slate-100">Cloud Engineering with secure delivery, automation, and observability.</p>
              </TiltCard>
              <TiltCard className="p-4">
                <div className="text-sm text-slate-400">Stack</div>
                <p className="mt-2 text-base text-slate-100">React + Tailwind SPA | Supabase backend | AWS S3 assets | Vercel deploy.</p>
              </TiltCard>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">Explore the Studio</h2>
          <p className="mt-2 text-slate-400">Dive into my latest work and experiments.</p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <Link to="/projects">
            <TiltCard className="group flex h-full min-h-[280px] flex-col justify-between p-8">
              <div>
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-sky-500/10 text-sky-400">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white transition-colors group-hover:text-sky-300">Build Gallery</h3>
                <p className="mt-2 h-20 text-slate-400">Full-stack applications, cloud architectures, and open-source tools.</p>
              </div>
              <div className="mt-4 flex items-center text-sm font-medium text-sky-500 opacity-60 transition-opacity group-hover:opacity-100">
                View Projects →
              </div>
            </TiltCard>
          </Link>

          <Link to="/studio">
            <TiltCard className="group flex h-full min-h-[280px] flex-col justify-between p-8">
              <div>
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-purple-500/10 text-purple-400">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white transition-colors group-hover:text-purple-300">Creative Studio</h3>
                <p className="mt-2 h-20 text-slate-400">High-end motion graphics, reels, and visual design showcases.</p>
              </div>
              <div className="mt-4 flex items-center text-sm font-medium text-purple-500 opacity-60 transition-opacity group-hover:opacity-100">
                Watch Reels →
              </div>
            </TiltCard>
          </Link>

          <Link to="/skills">
            <TiltCard className="group flex h-full min-h-[280px] flex-col justify-between p-8">
              <div>
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white transition-colors group-hover:text-emerald-300">Skills & Certs</h3>
                <p className="mt-2 h-20 text-slate-400">Technical timeline, certifications (AWS), and digital badges.</p>
              </div>
              <div className="mt-4 flex items-center text-sm font-medium text-emerald-500 opacity-60 transition-opacity group-hover:opacity-100">
                Explore Timeline →
              </div>
            </TiltCard>
          </Link>
        </div>
      </section>
    </div>
  );
}
