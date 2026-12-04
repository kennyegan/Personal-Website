import { dmMono, playfair } from '@/lib/fonts';
import { selectedResearch } from '@/lib/research';

export default function ResearchSection() {
  return (
    <section id="research" aria-labelledby="research-heading" className="mb-24 scroll-mt-16 lg:mb-28 lg:scroll-mt-24">
      <div className="mb-8 flex items-center gap-4">
        <h2 id="research-heading" className={`${dmMono.className} text-xs font-medium uppercase tracking-[0.28em] text-text-primary`}>
          Selected Research
        </h2>
        <span className="h-px flex-1 bg-gradient-to-r from-border/80 to-transparent" />
      </div>
      <div className="space-y-8">
        {selectedResearch.map(({ title, credit, status, description, link }) => (
          <article key={title} className="border-l border-border/75 pl-5">
            <h3 className={`${playfair.className} text-xl font-semibold leading-7 text-text-primary`}>{title}</h3>
            <p className="mt-2 text-sm text-text-primary">{credit}</p>
            <p className="mt-1 text-sm leading-6 text-accent-sky">{status}</p>
            <p className="mt-3 text-base leading-7 text-text-secondary">{description}</p>
            {link && <a className="mt-3 inline-block text-sm font-medium text-accent-cyan hover:underline" href={link.href}>{link.label}</a>}
          </article>
        ))}
      </div>
    </section>
  );
}
