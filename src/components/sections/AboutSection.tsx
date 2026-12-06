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
              I currently work full-time in AI R&amp;D at Amazon Lab126 on a research contract, contributing to embedded AI and multimodal systems research. My work includes building and evaluating an interactive AI agent. The prototype and research results are proprietary. I’m also finishing my B.S. in computer science at Wentworth Institute of Technology in Boston and expect to graduate in December 2026.
            </p>
            <p>
              I run <a href="https://www.strivetg.com/" className="text-accent-cyan hover:underline">Strive Technology Group</a>, which I founded before college. We build websites and reporting tools for small and midsize service businesses. We also help teams automate repetitive work and build AI prototypes they can test on their own workflows.
            </p>
            <p>
              The research question I keep coming back to is how people steer an agent over the course of a task. When someone says, “That didn’t work,” did the agent misunderstand the request, or did it understand and fail to carry it out? I want to study that distinction through public experiments that measure when an agent should check the outcome itself, when it should ask for clarification, and how much effort each choice asks of the person using it.
            </p>
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}
