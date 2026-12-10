import { Knight } from '../chess/Pieces';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="container-px mx-auto max-w-[85rem] py-11 sm:py-14">
      <div className="grid max-w-5xl gap-6 md:grid-cols-[1fr_0.75fr] md:items-start md:gap-12">
        <div>
          <h2 id="about-title" className="heading-md text-forest-dark">About & education</h2>
          <p className="mt-4 max-w-lg leading-relaxed text-ink/75">
            I enjoy building backend services and figuring out what happens when requests fail, overlap, or need to be retried. Away from the keyboard, I play chess.
          </p>
        </div>
        <div className="flex items-start gap-3 rounded-2xl border border-ink/10 bg-white p-5">
          <Knight className="mt-0.5 h-8 w-8 shrink-0 text-forest-dark" />
          <div>
            <p className="font-semibold text-forest-dark">B.Tech, Computer Science Engineering</p>
            <p className="mt-1 text-sm leading-relaxed text-ink/75">Malout Institute of Management and Information Technology, IKGPTU</p>
            <p className="mt-2 text-sm text-ink/65">Expected graduation in 2027</p>
          </div>
        </div>
      </div>
    </section>
  );
}
