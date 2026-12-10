import { Download } from 'lucide-react';
import { profile, sections } from '../data/content';
import { Knight } from './chess/Pieces';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-ink/10 bg-paper/95 backdrop-blur">
      <div className="container-px mx-auto grid max-w-[85rem] grid-cols-[1fr_auto] items-center gap-x-4 lg:grid-cols-[1fr_auto_1fr]">
        <a href="#home" className="col-start-1 row-start-1 flex w-fit items-center gap-2.5 py-3 text-sm font-semibold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-forest-dark text-paper">
            <Knight className="h-7 w-7" />
          </span>
          <span>{profile.name}</span>
        </a>
        <nav aria-label="Main navigation" className="col-span-2 col-start-1 row-start-2 flex flex-wrap gap-x-5 gap-y-1 border-t border-ink/10 py-2 text-sm font-medium text-ink/70 lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:border-0 lg:py-0">
          {sections.map(({ id, label }) => (
            <a key={id} className="py-1 hover:text-forest-dark" href={'#' + id}>{label}</a>
          ))}
        </nav>
        <a className="col-start-2 row-start-1 inline-flex items-center gap-1.5 justify-self-end rounded-full border border-ink/15 px-3 py-2 text-sm font-semibold hover:border-forest hover:text-forest-dark lg:col-start-3" href={profile.resumeUrl} download>
          <Download size={15} aria-hidden /> Resume<span className="sr-only"> (PDF)</span>
        </a>
      </div>
    </header>
  );
}
