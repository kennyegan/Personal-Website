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
              When someone tells an agent “that didn’t work,” did it misunderstand what they wanted, or did it understand the request and fail to carry it out?
            </p>
            <p>
              I began building agents independently in 2023 as a computer science undergraduate at Wentworth Institute of Technology. In May 2026, I continued that work under a research contract with <span className="text-accent-cyan">Amazon Lab126</span>. I lead the design and evaluation of an interactive agent prototype. The prototype, evaluations, and written results from this phase are internal.
            </p>
            <p>
              I want to extend this research through independent, public experiments. I’d like to test when an agent should ask the person for clarification, check the outcome of its last action, or continue on its own. I care about how often the task succeeds and how much effort the person spends getting it back on track.
            </p>
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}
