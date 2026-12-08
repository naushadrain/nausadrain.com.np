"use client";

import { useState } from "react";
import { flushSync } from "react-dom";
import { LazyMotion, domMax, m, useReducedMotion } from "motion/react";
import { projects } from "./projects";

const categories = ["All Projects", "SaaS", "ERP", "Healthcare", "E-commerce", "Corporate Websites", "Other Applications"];
type Project = (typeof projects)[number];

function Preview({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false);
  return <div className="preview">
    <div className="browser-bar" aria-hidden="true"><span className="browser-dots">● ● ●</span>{project.url ? new URL(project.url).hostname : project.category}</div>
    {project.image && !failed
      ? <img loading="lazy" src={"/images/" + project.image} alt={project.title + " website screenshot"} onError={() => setFailed(true)} />
      : <div className="project-monogram" aria-hidden="true">{project.title.split(" ").slice(0,2).map(w => w[0]).join("")}</div>}
  </div>;
}

function Card({ project, index }: { project: Project; index: number }) {
  const reduced = useReducedMotion();
  return <m.div style={{viewTransitionName: "project-" + project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}} layout={reduced ? false : "position"} initial={false} transition={{duration: reduced ? 0 : .32}} className="card-slot">
    <m.article className="project-card" data-light initial={false} whileInView={reduced ? undefined : { y: [10,0], opacity: [.8,1] }} viewport={{once:true,amount:.05}} transition={{duration:.45,delay:index%3*.055}}>
      <Preview project={project} />
      <div className="project-body"><div className="project-meta"><span>{project.label}</span>{project.status !== "Portfolio project" && <span className="project-status" data-status={project.status}>{project.status}</span>}</div>
        <h3>{project.title}</h3><p>{project.desc}</p>
        <ul className="tags">{project.tags.map(tag=><li key={tag}>{tag}</li>)}</ul>
        {(project.url || project.code) && <div className="project-actions">
          {project.url && <a href={project.url} target="_blank" rel="noopener noreferrer">Visit live site ↗</a>}
          {project.code && <a href={project.code} target="_blank" rel="noopener noreferrer">{project.codeLabel} code ↗</a>}
        </div>}
      </div>
    </m.article>
  </m.div>;
}

export default function ProjectCards() {
  const [category, setCategory] = useState("All Projects");
  const reduced = useReducedMotion();
  function selectCategory(name: string) {
    if (name === category) return;
    if (!document.startViewTransition || reduced) { setCategory(name); return; }
    document.startViewTransition(() => flushSync(() => setCategory(name)));
  }
  const all = category === categories[0];
  const filtered = projects.filter(project => all || project.category === category);
  const groups = all ? [
    {name:"Featured projects",items:filtered.filter(p=>p.featured)},
    {name:"More projects",items:filtered.filter(p=>!p.featured)}
  ] : [{name:category,items:filtered}];
  return <LazyMotion features={domMax}>
    <div className="filters" role="group" aria-label="Filter projects">{categories.map(name =>
      <button key={name} aria-pressed={name===category} onClick={()=>selectCategory(name)}>{name}</button>)}</div>
    <span role="status" className="sr-only">{filtered.length} projects shown</span>
    {groups.map(group=><section key={group.name} aria-label={group.name} className="project-group">
      {all && <h3 className="collection-heading">{group.name}</h3>}
      <div className={"projects-grid" + (group.name==="Featured projects" ? " featured" : "")}>
        {group.items.map((project,i)=><Card key={project.title} project={project} index={i} />)}
      </div>
    </section>)}
  </LazyMotion>;
}
