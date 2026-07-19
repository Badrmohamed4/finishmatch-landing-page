import ScrollReveal from "@/components/ui/ScrollReveal";

const FEATURES = [
  {
    title: "Reach Real Homeowners",
    description:
      "Receive qualified project requests instead of relying only on Facebook and social media.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path
          d="M11 2 3 7.5V19a1 1 0 0 0 1 1h5v-6h4v6h5a1 1 0 0 0 1-1V7.5L11 2Z"
          stroke="#5B3DF5" strokeWidth="1.6" strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Showcase Your Work",
    description:
      "Display your portfolio and previous projects to increase customer trust.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="2.5" y="4" width="17" height="14" rx="2" stroke="#5B3DF5" strokeWidth="1.6" />
        <path d="M2.5 15 7 10.5l3 3 4-4.5 5.5 6" stroke="#5B3DF5" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="7" cy="8" r="1.25" fill="#5B3DF5" />
      </svg>
    ),
  },
  {
    title: "Grow Your Business",
    description:
      "Become part of a trusted marketplace connecting homeowners with verified finishing companies.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M3 18 8 11l4 3 7-9" stroke="#5B3DF5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15 5h4v4" stroke="#5B3DF5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function Features() {
  return (
    <section className="bg-surface px-5 py-16 sm:px-8 sm:py-24" id="why">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal className="mx-auto max-w-lg text-center">
          <h2 className="font-display text-[28px] font-extrabold tracking-tight text-ink sm:text-4xl">
            Why FinishMatch?
          </h2>
        </ScrollReveal>

        <div className="mt-12 grid gap-5 sm:mt-14 sm:grid-cols-3 sm:gap-6">
          {FEATURES.map((feature, i) => (
            <ScrollReveal key={feature.title} delay={i * 100}>
              <div className="h-full rounded-2xl bg-white p-7 shadow-softer transition-shadow duration-200 hover:shadow-soft">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/[0.08]">
                  {feature.icon}
                </div>
                <h3 className="mt-5 font-display text-[17px] font-bold text-ink">
                  {feature.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-light">
                  {feature.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
