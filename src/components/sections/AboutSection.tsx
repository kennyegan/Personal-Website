import { dmMono } from '@/lib/fonts';
import AnimatedSection from '@/components/motion/AnimatedSection';

export default function AboutSection() {
  return (
    <section id="about" className="mb-24 scroll-mt-16 lg:mb-28 lg:scroll-mt-24">
      <AnimatedSection>
        <div className="mb-8 flex items-center gap-4">
          <h2
            className={`${dmMono.className} text-[0.68rem] font-medium uppercase tracking-[0.28em] text-text-primary`}
          >
            About
          </h2>
          <span className="h-px flex-1 bg-gradient-to-r from-border/80 to-transparent" />
        </div>
      </AnimatedSection>

      <AnimatedSection delay={0.15}>
        <div className="rounded-[32px] border border-border/75 bg-surface/48 px-6 py-7 shadow-[0_26px_72px_rgba(2,8,23,0.2)] backdrop-blur-md sm:px-8">
          <div className="space-y-5 text-base leading-7 text-text-secondary">
            <p className="text-[1.05rem] leading-8 text-text-primary/92">
              I’m a researcher and engineer working on AI agents, speech technology, and embedded systems. I began building agents independently in 2023 while studying computer science at Wentworth Institute of Technology. In 2026, I continued that work through a research contract with <span className="text-accent-cyan">Amazon Lab126</span>.
            </p>
            <p>
              At Wentworth, I studied how combining signals from body-worn microphones affects speech recognition and wrote camera software for our student satellite team. I also founded Strive Technology Group before college and continue to build websites and software for small businesses.
            </p>
            <p>
              The question I keep coming back to is how people can steer an agent over the course of a task. I want to expand this work through public experiments on how agents respond to corrections, recognize when an action has failed, and decide when asking for help is worth the interruption.
            </p>
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}
