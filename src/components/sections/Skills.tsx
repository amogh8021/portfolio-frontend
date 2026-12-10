import { skillGroups } from '../../data/content';

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-y border-ink/10 bg-[#eef1eb]">
      <div className="container-px mx-auto max-w-[85rem] py-11 sm:py-14">
        <h2 id="skills-title" className="heading-md text-forest-dark">Technical skills</h2>
        <div className="mt-6 grid gap-x-8 gap-y-5 md:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.name} className="border-l-2 border-gold pl-4">
              <h3 className="font-semibold text-forest-dark">{group.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">{group.items.join(' · ')}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
