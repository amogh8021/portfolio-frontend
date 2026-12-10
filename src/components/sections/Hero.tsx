import { ArrowDown, Download } from 'lucide-react';
import { profile } from '../../data/content';
import { Knight } from '../chess/Pieces';

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="board-texture border-b border-ink/10 bg-[#f5f3eb]">
      <div className="container-px mx-auto grid max-w-[85rem] items-center gap-12 py-12 sm:py-16 md:grid-cols-[1.3fr_0.7fr] lg:gap-16 lg:py-20">
        <div>
          <p className="mb-4 flex items-center gap-3 text-sm font-semibold text-forest-dark">
            <span aria-hidden className="h-px w-7 bg-gold" /> {profile.name}
          </p>
          <h1 id="hero-title" className="text-balance font-serif text-[clamp(2.45rem,5.8vw,5.55rem)] font-medium leading-[1.03] tracking-tightest text-forest-dark">
            Java Backend &amp; <span className="whitespace-nowrap">Full-Stack</span> Developer
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/75 sm:text-lg">
            I’m a B.Tech Computer Science student graduating in 2027. I built Pulse to monitor API uptime, track incidents, and enforce rate limits with Java, Spring Boot, PostgreSQL, and React.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              View Projects <ArrowDown size={16} aria-hidden />
            </a>
            <a href={profile.resumeUrl} download className="btn-secondary">
              <Download size={16} aria-hidden /> Download Resume
            </a>
          </div>
          <p className="mt-5 text-sm text-ink/65">Open to internships and entry-level roles.</p>
        </div>
        <div className="relative hidden min-w-0 md:block md:justify-self-end">
          <figure className="relative mx-auto w-full max-w-[19rem] overflow-hidden rounded-3xl border border-forest-dark/30 bg-forest-dark lg:max-w-[22rem]">
            <img src="/hero/heroImage.png" alt={profile.name} width="1315" height="1196" className="aspect-square w-full object-cover object-center" />
            <div aria-hidden className="absolute bottom-0 right-0 grid h-14 w-14 place-items-center rounded-tl-2xl bg-forest-dark/95 text-gold-light">
              <Knight className="h-9 w-9" />
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
