import { ArrowUpRight, ChevronDown, Github } from 'lucide-react';
import { otherProjects, pulse } from '../../data/content';

function Stack({ items }: { items: string[] }) {
  return (
    <ul aria-label="Technologies" className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full bg-forest-dark/[0.07] px-2.5 py-1 text-xs font-medium text-forest-dark">{item}</li>
      ))}
    </ul>
  );
}

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="container-px mx-auto max-w-[85rem] py-12 sm:py-16">
      <h2 id="projects-title" className="heading-lg text-forest-dark">Selected projects</h2>
      <article id="pulse" aria-labelledby="pulse-title" className="mt-7 overflow-hidden rounded-[1.75rem] border border-ink/10 bg-white shadow-sm lg:grid lg:grid-cols-[0.9fr_1.1fr]">
        <div className="p-5 sm:p-8">
          <p className="text-sm font-semibold text-forest-dark">{pulse.category}</p>
          <h3 id="pulse-title" className="mt-1 font-serif text-4xl font-medium tracking-tight sm:text-5xl">{pulse.name}</h3>
          <p className="mt-3 leading-relaxed text-ink/75">{pulse.summary}</p>
          <p className="mt-3 text-sm leading-relaxed text-ink/75"><strong className="text-ink">My contribution.</strong> {pulse.contribution}</p>
          <ul className="my-5 space-y-2.5 border-y border-ink/10 py-4 text-sm leading-relaxed text-ink/75">
            {pulse.highlights.map((item) => (
              <li key={item.title}><strong className="text-forest-dark">{item.title}.</strong> {item.description}</li>
            ))}
          </ul>
          <Stack items={pulse.stack} />
          <div className="mt-5 flex flex-wrap gap-2">
            <a href={pulse.demo} target="_blank" rel="noreferrer" className="btn-primary">
              Live Demo <ArrowUpRight size={16} aria-hidden />
            </a>
            <a href={pulse.source} target="_blank" rel="noreferrer" className="btn-secondary">
              <Github size={16} aria-hidden /> Source Code
            </a>
          </div>
        </div>
        <figure className="flex min-w-0 flex-col justify-center bg-[#e9eee7] p-4 sm:p-7">
          <img src={pulse.screenshot.src} alt={pulse.screenshot.alt} width="1348" height="926" loading="lazy" decoding="async" className="h-auto w-full rounded-xl border border-forest-dark/20 shadow-sm" />
          <figcaption className="mt-3 text-sm text-forest-dark">Pulse demo with sample monitoring data.</figcaption>
        </figure>
      </article>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {otherProjects.map((project) => (
          <article key={project.name} className="overflow-hidden rounded-[1.5rem] border border-ink/10 bg-white">
            <img src={project.screenshot.src} alt={project.screenshot.alt} loading="lazy" decoding="async" className="aspect-[16/8] w-full border-b border-ink/10 bg-paper-200 object-cover object-center" />
            <div className="p-5 sm:p-6">
              <p className="text-sm font-semibold text-forest-dark">{project.category}</p>
              <h3 className="mt-1 font-serif text-3xl">{project.name}</h3>
              <p className="mt-2 leading-relaxed text-ink/75">{project.summary}</p>
              <p className="mb-4 mt-3 text-sm leading-relaxed text-ink/75"><strong className="text-ink">My contribution.</strong> {project.contribution}</p>
              <Stack items={project.stack} />
              <details className="mt-4 border-t border-ink/10 pt-3">
                <summary className="inline-flex cursor-pointer items-center gap-1.5 rounded text-sm font-semibold text-forest-dark">
                  Technical details <ChevronDown size={15} aria-hidden />
                </summary>
                <ul className="mt-2 space-y-2 text-sm leading-relaxed text-ink/75">
                  {project.highlights.map((item) => <li key={item.title}><strong>{item.title}.</strong> {item.description}</li>)}
                </ul>
              </details>
              {project.source && (
                <a href={project.source} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 rounded text-sm font-semibold text-forest-dark hover:underline">
                  <Github size={16} aria-hidden /> Source Code<span className="sr-only"> for {project.name}</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
