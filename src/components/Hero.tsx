"use client";

interface HeroProps {
  onApplyClick: () => void;
}

export default function Hero({ onApplyClick }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-white px-5 pb-16 pt-14 sm:px-8 sm:pb-24 sm:pt-20">
      {/* Ambient backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-primary/[0.06] blur-3xl sm:h-[560px] sm:w-[560px]"
      />

      <div className="mx-auto flex max-w-6xl flex-col items-center">
        <div className="relative z-10 max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-primary/[0.06] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-primary">
            Now accepting early applications
          </span>

          <h1 className="mt-6 font-display text-[40px] font-extrabold leading-[1.08] tracking-tight text-ink sm:text-6xl">
            Join FinishMatch
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-ink-light sm:text-lg">
            Become one of the first verified finishing companies on Egypt&apos;s
            upcoming platform connecting homeowners with trusted contractors.
          </p>

          <p className="mx-auto mt-4 max-w-md text-sm text-ink-light/80">
            Submit your company information and portfolio to be considered
            for early onboarding.
          </p>

          <div className="mt-9 flex justify-center">
            <button
              onClick={onApplyClick}
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-display text-base font-semibold text-white shadow-glow transition-all duration-200 hover:bg-primary-600 hover:shadow-[0_10px_44px_rgba(91,61,245,0.35)] active:scale-[0.98]"
            >
              Apply Now
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              >
                <path
                  d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5"
                  stroke="white"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Signature element: a floor plan that draws itself, representing the
            craftsmanship this page exists to source — with a verified badge
            landing once the drawing completes. */}
        <div className="relative z-10 mt-14 flex w-full max-w-md items-center justify-center sm:mt-16">
          <div className="relative aspect-[4/3] w-full max-w-sm rounded-3xl bg-surface p-6 shadow-soft sm:p-8">
            <svg
              viewBox="0 0 320 240"
              fill="none"
              className="h-full w-full"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Outer room walls */}
              <rect
                x="20" y="20" width="280" height="200" rx="4"
                pathLength={1}
                className="blueprint-path"
                stroke="#5B3DF5" strokeWidth="2.5"
                style={{ animationDelay: "0.1s" }}
              />
              {/* Interior partition wall */}
              <path
                d="M160 20 V110"
                pathLength={1}
                className="blueprint-path"
                stroke="#5B3DF5" strokeWidth="2.5" strokeLinecap="round"
                style={{ animationDelay: "0.6s" }}
              />
              <path
                d="M160 150 V220"
                pathLength={1}
                className="blueprint-path"
                stroke="#5B3DF5" strokeWidth="2.5" strokeLinecap="round"
                style={{ animationDelay: "0.7s" }}
              />
              {/* Door swing arc */}
              <path
                d="M160 110 A40 40 0 0 1 120 150"
                pathLength={1}
                className="blueprint-path"
                stroke="#AD9BF9" strokeWidth="1.75" strokeDasharray="1 0"
                style={{ animationDelay: "0.9s" }}
              />
              {/* Kitchen counter line */}
              <path
                d="M40 40 H140"
                pathLength={1}
                className="blueprint-path"
                stroke="#C9BCFB" strokeWidth="1.75" strokeLinecap="round"
                style={{ animationDelay: "1.1s" }}
              />
              <path
                d="M180 40 H280"
                pathLength={1}
                className="blueprint-path"
                stroke="#C9BCFB" strokeWidth="1.75" strokeLinecap="round"
                style={{ animationDelay: "1.2s" }}
              />
            </svg>

            {/* Verified badge, arrives after the drawing completes */}
            <div
              className="absolute -right-3 -top-3 flex items-center gap-1.5 rounded-full bg-white px-3 py-2 opacity-0 shadow-soft animate-fade-up"
              style={{ animationDelay: "1.9s" }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="8" fill="#5B3DF5" />
                <path
                  d="M5 8.2 7 10l4-4.4"
                  stroke="white" strokeWidth="1.5"
                  strokeLinecap="round" strokeLinejoin="round"
                />
              </svg>
              <span className="text-xs font-semibold text-ink">Verified</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
