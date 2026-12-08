"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

const sections = ["About", "Experience", "Projects", "Contact"];
const roles = ["Full Stack Software Developer", "Node.js & Laravel Developer", "SaaS Application Developer", "REST API Developer", "ERP System Developer", "Next.js & React Developer"];

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const progress = useRef<HTMLSpanElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const targets = sections.map(s => document.getElementById(s.toLowerCase()));
    const timeline = document.querySelector<HTMLElement>(".timeline");
    let frame = 0;
    function update() {
      frame = 0;
      const y = window.scrollY;
      const total = document.documentElement.scrollHeight - innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${total > 0 ? y / total : 0})`;
      setScrolled(y > 20);
      const visible = targets.filter(el => el && el.getBoundingClientRect().top <= innerHeight * .42);
      setActive(total > 0 && y >= total - 2 ? "contact" : visible.at(-1)?.id ?? "");
      if (timeline) {
        const rect = timeline.getBoundingClientRect();
        timeline.style.setProperty("--progress", String(Math.min(1, Math.max(0, (innerHeight * .72 - rect.top) / rect.height))));
      }
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update); }
    const resize = new ResizeObserver(schedule);
    resize.observe(document.body);
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => { cancelAnimationFrame(frame); resize.disconnect(); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); };
  }, []);
  const links = sections.map(name => <a key={name} href={"#" + name.toLowerCase()} aria-current={active === name.toLowerCase() ? "location" : undefined} onClick={() => setOpen(false)}>{name}</a>);
  return <header className={"site-header" + (scrolled || open ? " glass" : "")} onKeyDown={e => {
    if (e.key === "Escape" && open) { setOpen(false); toggle.current?.focus(); }
  }}>
    <span ref={progress} className="reading-progress" aria-hidden="true" />
    <nav className="nav-shell" aria-label="Primary">
      <a className="identity" href="#home" onClick={() => setOpen(false)}><b>NR</b><span>Naushad Rain</span></a>
      <div className="desktop-links">{links}</div>
      <a className="cv-link" href="/Mohammad_Naushad_Rain_CV.pdf" download aria-label="Download CV (PDF)"><span className="download-prefix">Download </span>CV <span aria-hidden="true">↓</span></a>
      <a className="cv-link" href="/Mohammad_Naushad_Rain_Cover_Letter.pdf" download aria-label="Download cover letter (PDF)">Cover letter <span aria-hidden="true">↓</span></a>
      <button ref={toggle} className="menu-toggle" aria-expanded={open} aria-controls="mobile-links" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
    </nav>
    <nav id="mobile-links" aria-label="Mobile" hidden={!open}>{links}</nav>
    <noscript><nav className="fallback-nav">{sections.map(s => <a key={s} href={"#" + s.toLowerCase()}>{s}</a>)}</nav></noscript>
  </header>;
}

export function Words({ children }: { children: string }) {
  return <>{children.split(" ").map((word, i) => <span key={i} className="word-mask"><span style={{animationDelay: i * 40 + "ms"}}>{word}</span>{" "}</span>)}</>;
}

export function HeroTitle() {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(() => { if (!document.hidden) setIndex(i => (i + 1) % roles.length); }, 3900);
    return () => clearInterval(timer);
  }, [reduced]);
  return <>
    <p className="hero-greeting">Hello, I’m</p>
    <h1 className="hero-name" aria-label="Mohammad Naushad Rain">{["Mohammad", "Naushad Rain"].map((line, row) =>
      <span key={line} aria-hidden="true">{Array.from(line).map((ch, i) => <i key={i} style={{animationDelay: (100 + (row * 8 + i) * 23) + "ms"}}>{ch === " " ? "\u00a0" : ch}</i>)}</span>)}</h1>
    <h2 className="role-line"><span className="sr-only">{roles[0]}</span><span key={index} className="role-words" aria-hidden="true"><Words>{roles[index]}</Words></span></h2>
  </>;
}

export function Introduction() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (location.hash || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (sessionStorage.getItem("nr-intro")) return;
      sessionStorage.setItem("nr-intro", "1");
    } catch { return; }
    setShow(true);
  }, []);
  useEffect(() => {
    if (!show) return;
    const timer = setTimeout(() => setShow(false), 680);
    return () => clearTimeout(timer);
  }, [show]);
  return show ? <div className="intro" aria-hidden="true"><b>NR</b></div> : null;
}

export function Statistics({ count }: { count: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!ref.current || reduced || !("IntersectionObserver" in window)) return;
    const items = ref.current.querySelectorAll<HTMLElement>("[data-total]");
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function tick(time: number) {
        const t = Math.min(1, (time - start) / 800);
        items.forEach(el => { el.textContent = String(Math.round(Number(el.dataset.total) * (1 - (1 - t) ** 3))); });
        if (t < 1) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    });
    observer.observe(ref.current);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); items.forEach(el => { el.textContent = el.dataset.total!; }); };
  }, [reduced]);
  return <section className="stat-band" aria-label="Portfolio statistics"><div ref={ref} className="stat-grid">{[[count,"Selected projects"],[16,"Roles in one SaaS platform"],[6,"International markets"],[3,"Core backend ecosystems"]].map(([n,label],i) =>
    <div className="stat reveal" key={label} style={{animationDelay:i*65+"ms"}}><strong aria-hidden="true" data-total={n}>{n}</strong><span className="sr-only">{n} </span><span>{label}</span></div>)}</div></section>;
}

export function usePageEffects() {
  useEffect(() => {
    const year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = matchMedia("(min-width: 960px) and (hover: hover) and (pointer: fine)");
    const observer = "IntersectionObserver" in window ? new IntersectionObserver(entries => entries.forEach(({target,isIntersecting}) => {
      if (isIntersecting) { target.classList.add("entered"); observer?.unobserve(target); }
    }), {threshold: 0.04}) : null;
    document.querySelectorAll(".reveal, .section-heading, .timeline article, .contact-details > div, footer").forEach(el => observer?.observe(el));
    let lit: HTMLElement | null = null;
    function clear() {
      if (!lit) return;
      for (const key of ["--mx","--my","--rx","--ry","--dx","--dy"]) lit.style.removeProperty(key);
      lit = null;
    }
    function move(e: PointerEvent) {
      const el = (e.target as Element).closest<HTMLElement>("[data-light]");
      if (el !== lit) clear();
      if (!el || e.pointerType === "touch") return;
      lit = el;
      const r = el.getBoundingClientRect();
      const x = e.clientX-r.left, y = e.clientY-r.top;
      el.style.setProperty("--mx", x+"px"); el.style.setProperty("--my", y+"px");
      el.style.setProperty("--rx", (0.5-y/r.height)*4+"deg"); el.style.setProperty("--ry", (x/r.width-0.5)*4+"deg");
      el.style.setProperty("--dx", (x/r.width-0.5)*6+"px"); el.style.setProperty("--dy", (y/r.height-0.5)*6+"px");
    }
    function configure() {
      document.removeEventListener("pointermove",move);
      clear();
      if (desktop.matches && !reduced.matches) document.addEventListener("pointermove",move,{passive:true});
    }
    configure(); desktop.addEventListener("change",configure); reduced.addEventListener("change",configure);
    document.addEventListener("pointerleave",clear);
    return () => { observer?.disconnect(); desktop.removeEventListener("change",configure); reduced.removeEventListener("change",configure); document.removeEventListener("pointermove",move); document.removeEventListener("pointerleave",clear); clear(); };
  }, []);
}

const skills = [
  ["Backend development","{ }",["Node.js","Express.js","PHP","Laravel"]],
  ["Frontend development","</>",["Next.js","React","TypeScript","Tailwind CSS"]],
  ["Database management","DB",["MySQL","PostgreSQL","MongoDB","Oracle"]],
  ["DevOps and deployment",">_",["Linux","AWS","DigitalOcean"]],
  ["Development tools","git",["GitHub"]],
] as const;

export function Skills() {
  const [paused,setPaused] = useState(false);
  const technologies = skills.flatMap(([, , names]) => [...names]);
  return <section className="skills-section" aria-labelledby="skills-heading">
    <div className="section-shell"><p className="eyebrow">Technical toolkit</p><h2 id="skills-heading" className="section-heading"><Words>Tools I use to ship.</Words></h2>
    <div className="skills-grid">{skills.map(([label,icon,items],i) => <article key={label} className="skill-card reveal" data-light style={{animationDelay:i*55+"ms"}}><b aria-hidden="true">{icon}</b><h3>{label}</h3><ul className="tags">{items.map(name => <li key={name}>{name}</li>)}</ul></article>)}</div>
    <div className="marquee" data-paused={paused}><div className="marquee-track" aria-hidden="true">{[0,1].map(i=><div key={i}>{technologies.map(t=><span key={t}>{t}</span>)}</div>)}</div>
    <button aria-label={paused?"Play technology marquee":"Pause technology marquee"} onClick={()=>setPaused(!paused)}>{paused?"▶":"Ⅱ"}</button></div></div>
  </section>;
}
