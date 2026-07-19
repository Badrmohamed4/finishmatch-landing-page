"use client";

interface HeaderProps {
  onApplyClick: () => void;
}

// Minimal sticky header. Logo is a placeholder mark — swap the SVG monogram
// for the real FinishMatch logo when available.
export default function Header({ onApplyClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-black/[0.06] bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <div className="flex items-center gap-2.5">
          {/* Logo placeholder — monogram mark */}
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">
            F
          </div>
          <span className="font-display text-[17px] font-bold tracking-tight text-ink">
            FinishMatch
          </span>
        </div>
        <button
          onClick={onApplyClick}
          className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition-transform duration-150 hover:bg-primary-600 active:scale-95 sm:px-5"
        >
          Apply Now
        </button>
      </div>
    </header>
  );
}
