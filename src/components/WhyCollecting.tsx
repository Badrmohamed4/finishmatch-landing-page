import ScrollReveal from "@/components/ui/ScrollReveal";

export default function WhyCollecting() {
  return (
    <section className="bg-white px-5 py-16 sm:px-8 sm:py-20">
      <ScrollReveal className="mx-auto max-w-xl text-center">
        <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">
          Why are we collecting this information?
        </h2>
        <p className="mt-4 text-[15px] leading-relaxed text-ink-light">
          FinishMatch is currently building a network of trusted finishing
          companies before launching the full platform. Early applicants may
          receive priority onboarding when the platform officially launches.
        </p>
      </ScrollReveal>
    </section>
  );
}
