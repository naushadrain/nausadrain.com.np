"use client";
import { useEffect } from "react";
import { projects } from "./projects";
import ProjectCards from "./project-cards";
export default function Home() {
  useEffect(() => { const button = document.getElementById("menuButton"); const menu = document.getElementById("mobileMenu"); const toggle = () => { const open = button?.getAttribute("aria-expanded") === "true"; button?.setAttribute("aria-expanded", String(!open)); menu?.classList.toggle("hidden", open); }; const close = () => { menu?.classList.add("hidden"); button?.setAttribute("aria-expanded", "false"); }; button?.addEventListener("click", toggle); menu?.addEventListener("click", close); const year = document.getElementById("year"); if (year) year.textContent = String(new Date().getFullYear()); const observer = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); observer.unobserve(e.target); } })); document.querySelectorAll(".reveal").forEach(e => observer.observe(e)); return () => { observer.disconnect(); button?.removeEventListener("click", toggle); menu?.removeEventListener("click", close); }; }, []);
  return <div className="overflow-x-hidden bg-ink font-sans text-slate-200 antialiased selection:bg-mint selection:text-ink">
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <div className="grid-fade absolute inset-0"></div>
      <div className="absolute -left-36 top-10 h-96 w-96 rounded-full bg-cyan/8 blur-3xl"></div>
      <div className="absolute -right-32 top-[28rem] h-96 w-96 rounded-full bg-violet/8 blur-3xl"></div>
    </div>

    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/8 bg-ink/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10" aria-label="Primary navigation">
        <a href="#home" className="group flex items-center gap-3" aria-label="Go to home">
          <span className="flex size-9 items-center justify-center rounded-xl border border-mint/30 bg-mint/10 font-display text-sm font-extrabold text-mint shadow-[0_0_30px_rgba(94,234,212,.12)] transition group-hover:scale-105">NR</span>
          <span className="hidden font-display text-sm font-bold tracking-tight text-white sm:block">Naushad Rain</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <a href="#about" className="text-sm font-medium text-slate-400 transition hover:text-white">About</a>
          <a href="#experience" className="text-sm font-medium text-slate-400 transition hover:text-white">Experience</a>
          <a href="#projects" className="text-sm font-medium text-slate-400 transition hover:text-white">Projects</a>
          <a href="#contact" className="text-sm font-medium text-slate-400 transition hover:text-white">Contact</a>
        </div>

        <div className="flex items-center gap-3">
          <a href="Mohammad_Naushad_Rain_CV.pdf" download className="hidden items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:border-mint/40 hover:bg-mint/10 sm:inline-flex">
            Download CV
            <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14" />
            </svg>
          </a>
          <button id="menuButton" type="button" className="inline-flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white md:hidden" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobileMenu">
            <svg id="menuIcon" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeWidth="1.8" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </nav>

      <div id="mobileMenu" className="hidden border-t border-white/8 bg-ink/95 px-5 py-5 backdrop-blur-xl md:hidden">
        <div className="mx-auto grid max-w-7xl gap-2">
          <a href="#about" className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-300 hover:bg-white/5 hover:text-white">About</a>
          <a href="#experience" className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-300 hover:bg-white/5 hover:text-white">Experience</a>
          <a href="#projects" className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-300 hover:bg-white/5 hover:text-white">Projects</a>
          <a href="#contact" className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-300 hover:bg-white/5 hover:text-white">Contact</a>
          <a href="Mohammad_Naushad_Rain_CV.pdf" download className="mt-2 inline-flex items-center justify-center rounded-xl bg-mint px-4 py-3 text-sm font-bold text-ink">Download CV</a>
        </div>
      </div>
    </header>

    <main className="relative z-10">
      <section id="home" className="flex min-h-screen items-center pt-24">
        <div className="mx-auto grid w-full max-w-7xl gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[1.08fr_.92fr] lg:items-center lg:px-10 lg:py-24">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-mint/20 bg-mint/7 px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-[.18em] text-mint">
              <span className="size-2 rounded-full bg-mint shadow-[0_0_15px_#5eead4]"></span>
              Available for full stack opportunities
            </div>

            <p className="mb-4 font-mono text-sm font-bold uppercase tracking-[.18em] text-cyan">Hello, I’m</p>
            <h1 className="max-w-4xl font-display text-5xl font-extrabold leading-[1.02] tracking-[-.05em] text-white sm:text-6xl lg:text-7xl">
              Mohammad<br />Naushad Rain<span className="text-mint">.</span>
            </h1>
            <h2 className="mt-6 max-w-2xl font-display text-2xl font-semibold leading-tight tracking-tight text-slate-300 sm:text-3xl">
              Full Stack Software Developer building scalable SaaS and production web applications.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
              I design secure REST APIs, multi-tenant SaaS platforms, and production web applications for teams across Asia, the Middle East, Australia, and the UK.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#projects" className="inline-flex items-center justify-center gap-2 rounded-full bg-mint px-6 py-3.5 text-sm font-bold text-ink shadow-[0_12px_35px_rgba(94,234,212,.18)] transition hover:-translate-y-0.5 hover:bg-[#7ff5e4]">
                Explore my work
                <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14m-5-5 5 5-5 5" />
                </svg>
              </a>
              <a href="mailto:msnausad678@gmail.com" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition hover:border-white/25 hover:bg-white/9">
                Let’s work together
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500">
              <a href="https://github.com/naushadrain" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-white">
                <svg className="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 .7a11.5 11.5 0 0 0-3.64 22.42c.58.1.79-.25.79-.56v-2.23c-3.22.7-3.9-1.37-3.9-1.37-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.57-.3-5.27-1.29-5.27-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.71 5.39-5.29 5.68.42.36.79 1.07.79 2.16v3.2c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7Z" />
                </svg>
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/mohammad-naushad-rain-545958182/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-white">
                <svg className="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.86-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.33V8.98h3.42v1.57h.05c.47-.9 1.64-1.86 3.37-1.86 3.61 0 4.28 2.38 4.28 5.47v6.29ZM5.31 7.41a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13Zm1.78 13.04H3.53V8.98h3.56v11.47Z" />
                </svg>
                LinkedIn
              </a>
              <span className="inline-flex items-center gap-2"><svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 21s7-4.35 7-11a7 7 0 1 0-14 0c0 6.65 7 11 7 11Z" />
                <circle cx="12" cy="10" r="2" />
              </svg>Kathmandu, Nepal</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:mx-0">
            <div aria-hidden="true" className="absolute -inset-8 rounded-full bg-gradient-to-tr from-cyan/12 via-transparent to-violet/12 blur-2xl"></div>
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-panel/90 shadow-2xl shadow-black/35">
              <div className="flex items-center justify-between border-b border-white/8 px-5 py-4">
                <div className="flex gap-2"><span className="size-2.5 rounded-full bg-rose-400/80"></span><span className="size-2.5 rounded-full bg-amber-300/80"></span><span className="size-2.5 rounded-full bg-emerald-300/80"></span></div>
                <span className="font-mono text-[10px] uppercase tracking-[.16em] text-slate-500">developer.profile.ts</span>
              </div>
              <div className="space-y-5 p-6 font-mono text-xs leading-7 sm:p-8 sm:text-sm">
                <p><span className="text-violet">const</span> <span className="text-cyan">developer</span> <span className="text-slate-500">=</span> <span className="text-amber-200">{"{"}</span></p>
                <div className="space-y-2 pl-5 sm:pl-7">
                  <p><span className="text-slate-400">name:</span> <span className="text-emerald-300">"Mohammad Naushad Rain"</span>,</p>
                  <p><span className="text-slate-400">role:</span> <span className="text-emerald-300">"Full Stack Software Developer"</span>,</p>
                  <p><span className="text-slate-400">stack:</span> <span className="text-amber-200">[</span></p>
                  <p className="pl-5 text-emerald-300">"Node.js", "Laravel", "Next.js",</p>
                  <p className="pl-5 text-emerald-300">"MySQL", "MongoDB", "PostgreSQL"</p>
                  <p><span className="text-amber-200">]</span>,</p>
                  <p><span className="text-slate-400">focus:</span> <span className="text-emerald-300">"Secure, scalable systems"</span>,</p>
                  <p><span className="text-slate-400">ships:</span> <span className="text-cyan">true</span></p>
                </div>
                <p><span className="text-amber-200">{"}"}</span>;</p>
                <div className="mt-6 flex items-center gap-3 rounded-2xl border border-mint/15 bg-mint/6 px-4 py-3 text-slate-300">
                  <span className="size-2 animate-pulse rounded-full bg-mint"></span>
                  <span className="text-[11px] sm:text-xs">Building APIs that teams can trust.</span>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 hidden animate-[float_5s_ease-in-out_infinite] rounded-2xl border border-white/10 bg-panel-soft/90 px-4 py-3 shadow-xl backdrop-blur sm:block">
              <p className="font-mono text-[10px] uppercase tracking-[.16em] text-slate-500">Current focus</p>
              <p className="mt-1 text-sm font-bold text-white">SaaS + Microservices</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/8 bg-white/[.025]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-white/8 px-5 sm:px-8 lg:grid-cols-4 lg:divide-y-0 lg:px-10">
          <div className="px-3 py-8 sm:px-6">
            <p className="font-display text-3xl font-extrabold text-white">{projects.length}</p>
            <p className="mt-1 text-sm text-slate-500">Selected projects</p>
          </div>
          <div className="px-3 py-8 sm:px-6">
            <p className="font-display text-3xl font-extrabold text-white">16</p>
            <p className="mt-1 text-sm text-slate-500">Roles in one SaaS platform</p>
          </div>
          <div className="px-3 py-8 sm:px-6">
            <p className="font-display text-3xl font-extrabold text-white">6</p>
            <p className="mt-1 text-sm text-slate-500">International markets</p>
          </div>
          <div className="px-3 py-8 sm:px-6">
            <p className="font-display text-3xl font-extrabold text-white">3</p>
            <p className="mt-1 text-sm text-slate-500">Core backend ecosystems</p>
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="reveal grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[.2em] text-mint">01 / About</p>
              <h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-.04em] text-white sm:text-5xl">Backend thinking.<br />Product awareness.</h2>
            </div>
            <div className="space-y-6 text-base leading-8 text-slate-400 sm:text-lg">
              <p>I’m a backend-focused developer who enjoys turning complex business workflows into clear, secure, and maintainable systems. My work spans multi-tenant school platforms, recruitment products, healthcare applications, e-commerce, document verification, KYC, and role-based portals.</p>
              <p>I work primarily with Node.js, Express.js, Laravel, relational and document databases, while also building API-connected interfaces with Next.js, React, and TypeScript. I care about validation, access control, observability, deployment, and the small details that make software dependable in production.</p>
              <div className="grid gap-4 pt-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/8 bg-white/[.03] p-5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[.18em] text-cyan">Education</p>
                  <p className="mt-2 font-semibold text-white">BSc (Hons) Computing</p>
                  <p className="mt-1 text-sm leading-6 text-slate-500">Leeds Beckett University<br />The British College, Kathmandu</p>
                </div>
                <div className="rounded-2xl border border-white/8 bg-white/[.03] p-5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[.18em] text-violet">Location</p>
                  <p className="mt-2 font-semibold text-white">Kathmandu, Nepal</p>
                  <p className="mt-1 text-sm leading-6 text-slate-500">Open to international, remote, and backend-focused opportunities.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="reveal rounded-[2rem] border border-white/8 bg-panel/70 p-6 sm:p-9 lg:p-12">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[.2em] text-mint">Technical toolkit</p>
                <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white">Tools I use to ship.</h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-slate-500">A backend-first stack, supported by modern frontend and deployment tools.</p>
            </div>
            <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="bg-panel-soft p-6">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[.18em] text-cyan">Backend</p>
                <div className="mt-4 flex flex-wrap gap-2"><span className="rounded-lg bg-white/5 px-3 py-2 text-sm text-slate-300">Node.js</span><span className="rounded-lg bg-white/5 px-3 py-2 text-sm text-slate-300">Express.js</span><span className="rounded-lg bg-white/5 px-3 py-2 text-sm text-slate-300">PHP</span><span className="rounded-lg bg-white/5 px-3 py-2 text-sm text-slate-300">Laravel</span></div>
              </div>
              <div className="bg-panel-soft p-6">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[.18em] text-violet">Data</p>
                <div className="mt-4 flex flex-wrap gap-2"><span className="rounded-lg bg-white/5 px-3 py-2 text-sm text-slate-300">MySQL</span><span className="rounded-lg bg-white/5 px-3 py-2 text-sm text-slate-300">PostgreSQL</span><span className="rounded-lg bg-white/5 px-3 py-2 text-sm text-slate-300">MongoDB</span><span className="rounded-lg bg-white/5 px-3 py-2 text-sm text-slate-300">Oracle</span></div>
              </div>
              <div className="bg-panel-soft p-6">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[.18em] text-amber-300">Frontend</p>
                <div className="mt-4 flex flex-wrap gap-2"><span className="rounded-lg bg-white/5 px-3 py-2 text-sm text-slate-300">Next.js</span><span className="rounded-lg bg-white/5 px-3 py-2 text-sm text-slate-300">React</span><span className="rounded-lg bg-white/5 px-3 py-2 text-sm text-slate-300">TypeScript</span><span className="rounded-lg bg-white/5 px-3 py-2 text-sm text-slate-300">Tailwind CSS</span></div>
              </div>
              <div className="bg-panel-soft p-6">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[.18em] text-emerald-300">Delivery</p>
                <div className="mt-4 flex flex-wrap gap-2"><span className="rounded-lg bg-white/5 px-3 py-2 text-sm text-slate-300">GitHub</span><span className="rounded-lg bg-white/5 px-3 py-2 text-sm text-slate-300">Linux</span><span className="rounded-lg bg-white/5 px-3 py-2 text-sm text-slate-300">AWS</span><span className="rounded-lg bg-white/5 px-3 py-2 text-sm text-slate-300">DigitalOcean</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="scroll-mt-24 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="reveal grid gap-12 lg:grid-cols-[.78fr_1.22fr] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="font-mono text-xs font-bold uppercase tracking-[.2em] text-mint">02 / Experience</p>
              <h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-.04em] text-white sm:text-5xl">From requirements to reliable releases.</h2>
              <p className="mt-5 max-w-md leading-7 text-slate-500">Hands-on backend engineering, production delivery, and team leadership across international projects.</p>
            </div>
            <div className="relative border-l border-white/10 pl-6 sm:pl-9">
              <article className="relative pb-12"><span className="absolute -left-[31px] top-1.5 size-3 rounded-full border-2 border-ink bg-mint shadow-[0_0_18px_rgba(94,234,212,.7)] sm:-left-[43px]"></span>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">Senior Node.js &amp; Laravel Developer</h3>
                    <p className="mt-1 font-semibold text-mint">Codeilo Solution Pvt. Ltd.</p>
                  </div>
                  <p className="shrink-0 font-mono text-[11px] uppercase tracking-[.12em] text-slate-500">Jan 2025 — Dec 2026</p>
                </div>
                <p className="mt-5 leading-7 text-slate-400">Develop secure Node.js and Laravel APIs, authentication, RBAC, scheduling, e-commerce, document verification, audit logs, email notifications, database workflows, and production integrations.</p>
              </article>
              <article className="relative pb-12"><span className="absolute -left-[31px] top-1.5 size-3 rounded-full border-2 border-ink bg-cyan sm:-left-[43px]"></span>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">Backend Developer &amp; Team Leader</h3>
                    <p className="mt-1 font-semibold text-cyan">Discount E-commerce Pvt. Ltd.</p>
                  </div>
                  <p className="shrink-0 font-mono text-[11px] uppercase tracking-[.12em] text-slate-500">Jan 2025 — Aug 2026</p>
                </div>
                <p className="mt-5 leading-7 text-slate-400">Lead backend development for a healthcare application, supporting API architecture, databases, team coordination, security, and delivery planning.</p>
              </article>
              <article className="relative"><span className="absolute -left-[31px] top-1.5 size-3 rounded-full border-2 border-ink bg-violet sm:-left-[43px]"></span>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">Backend Developer</h3>
                    <p className="mt-1 font-semibold text-violet">Mega Web Link</p>
                  </div>
                  <p className="shrink-0 font-mono text-[11px] uppercase tracking-[.12em] text-slate-500">Oct 2024 — Dec 2024</p>
                </div>
                <p className="mt-5 leading-7 text-slate-400">Built Laravel APIs, managed relational databases, optimized server-side performance, and integrated backend services.</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="scroll-mt-24 border-y border-white/8 bg-white/[.02] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="reveal flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[.2em] text-mint">03 / Selected projects</p>
              <h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-.04em] text-white sm:text-5xl">Systems built for real work.</h2>
            </div>
            <p className="max-w-md leading-7 text-slate-500">A selection of production applications and projects in development across SaaS, ERP, healthcare, e-commerce and modern websites.</p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <ProjectCards />
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="reveal relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-gradient-to-br from-[#10263b] via-panel to-[#17172f] p-7 sm:p-12 lg:p-16">
            <div aria-hidden="true" className="absolute -right-20 -top-20 size-72 rounded-full border border-mint/10"></div>
            <div aria-hidden="true" className="absolute -right-6 -top-6 size-48 rounded-full border border-violet/10"></div>
            <div className="relative grid gap-12 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[.2em] text-mint">04 / Contact</p>
                <h2 className="mt-5 max-w-3xl font-display text-4xl font-extrabold leading-tight tracking-[-.04em] text-white sm:text-5xl lg:text-6xl">Have a software challenge worth solving?</h2>
                <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">Let’s talk about secure APIs, SaaS architecture, Laravel or Node.js development, and production-ready web platforms.</p>
                <a href="mailto:msnausad678@gmail.com" className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:bg-mint">Start a conversation <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14m-5-5 5 5-5 5" />
                </svg></a>
              </div>
              <div className="space-y-4 lg:text-right">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[.16em] text-slate-500">Email</p><a href="mailto:msnausad678@gmail.com" className="mt-1 inline-block font-semibold text-white hover:text-mint">msnausad678@gmail.com</a>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[.16em] text-slate-500">Phone</p><a href="tel:+9779819931015" className="mt-1 inline-block font-semibold text-white hover:text-mint">+977 981 993 1015</a>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[.16em] text-slate-500">Based in</p>
                  <p className="mt-1 font-semibold text-white">Tinkune, Kathmandu</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer className="relative z-10 border-t border-white/8">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
        <p>© <span id="year">2026</span> Mohammad Naushad Rain.</p>
        <div className="flex items-center gap-5"><a href="https://github.com/naushadrain" target="_blank" rel="noreferrer" className="transition hover:text-white">GitHub</a><a href="https://www.linkedin.com/in/mohammad-naushad-rain-545958182/" target="_blank" rel="noreferrer" className="transition hover:text-white">LinkedIn</a><a href="#home" className="transition hover:text-white">Back to top ↑</a></div>
      </div>
    </footer>

  </div>;
}
