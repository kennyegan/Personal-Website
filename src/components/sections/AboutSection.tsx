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
              I’m an AI researcher and engineer based in Boston. I’m graduating from Wentworth Institute of Technology in December 2026 with a B.S. in computer science. Before college, I founded <a href="https://www.strivetg.com/" className="text-accent-cyan hover:underline">Strive Technology Group</a>. We build websites and reporting tools for small and midsize service businesses, help teams automate repetitive work with AI, and develop prototypes to test what AI can reliably do.
            </p>
            <p>
              I currently work full-time in AI R&amp;D at Amazon Lab126 on a research contract, contributing to embedded AI and multimodal systems research. My work includes building and evaluating an interactive AI agent. The prototype and research results are proprietary.
            </p>
            <p>
              I want to study how people steer an agent when a task changes. If someone corrects an instruction halfway through, how should that correction shape what the agent does next? I’d like to explore this through public experiments that measure when an agent should check its work, when it should ask for clarification, and how much effort those choices save the person using it.
            </p>
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}
