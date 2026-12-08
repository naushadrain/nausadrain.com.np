"use client";
import { useState } from "react";
import { projects } from "./projects";
function Screenshot({ project }: { project: (typeof projects)[number] }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-panel-soft to-ink">
      {project.image && !failed ? (
        <img
          src={`/images/${project.image}`}
          alt={`Screenshot of ${project.title}`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="size-full object-cover object-top"
        />
      ) : (
        <div className="flex size-full flex-col items-center justify-center gap-2 p-6 text-center">
          <span className="text-4xl font-bold text-white">{project.title.slice(0, 2).toUpperCase()}</span>
          <span className="text-xs text-slate-400">{project.label}</span>
        </div>
      )}
    </div>
  );
}
export default function ProjectCards(){return <>{projects.map((p,i)=><article key={p.title} className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-panel transition hover:-translate-y-1 hover:border-mint/30"><div className="border-b border-white/10 bg-panel-soft p-3"><div className="overflow-hidden rounded-xl border border-white/10"><div className="flex gap-2 p-3 text-xs text-slate-400"><span className="text-mint">● ● ●</span>{p.url ? p.url.replace(/^https?:\/\//,'') : 'Portfolio project'}</div><Screenshot project={p}/></div></div><div className="flex flex-1 flex-col p-7"><div className="flex justify-between text-xs uppercase tracking-wider text-mint"><span>{p.label}</span><span>{String(i+1).padStart(2,'0')}</span></div><h3 className="mt-5 text-2xl font-bold text-white">{p.title}</h3><p className="mt-3 flex-1 leading-7 text-slate-400">{p.desc}</p><div className="mt-6 flex flex-wrap gap-2">{p.tags.map(tag=><span key={tag} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-300">{tag}</span>)}</div><div className="mt-7 flex flex-wrap gap-3">{p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className="rounded-full bg-mint px-4 py-2 text-xs font-bold text-ink">Visit live site ↗</a>}{p.code && <a href={p.code} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/20 px-4 py-2 text-xs font-bold text-white">{p.codeLabel || 'GitHub'} code</a>}</div></div></article>)}</>}
