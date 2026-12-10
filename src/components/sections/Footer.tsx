import { profile } from '../../data/content';
import { Knight } from '../chess/Pieces';

export default function Footer() {
  return (
    <footer className="border-t border-paper/15 bg-forest-dark text-paper">
      <div className="container-px mx-auto flex max-w-[85rem] flex-wrap items-center justify-between gap-x-6 gap-y-3 py-5">
        <a href="#home" className="flex items-center gap-2 text-sm font-medium hover:underline">
          <Knight className="h-6 w-6 text-gold-light" /> {profile.name}
        </a>
        <nav aria-label="Footer links" className="flex flex-wrap gap-4 text-sm text-paper/85">
          <a href={profile.github} className="hover:underline">GitHub</a>
          <a href={profile.linkedin} className="hover:underline">LinkedIn</a>
          <a href={profile.resumeUrl} download className="hover:underline">Resume (PDF)</a>
        </nav>
      </div>
    </footer>
  );
}
