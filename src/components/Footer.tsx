export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-black/[0.06] bg-surface px-5 py-12 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:justify-between sm:text-left">
        <div>
          <div className="flex items-center justify-center gap-2 sm:justify-start">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-xs font-bold text-white">
              F
            </div>
            <span className="font-display text-[15px] font-bold text-ink">
              FinishMatch
            </span>
          </div>
          <p className="mt-2 max-w-xs text-sm text-ink-light">
            Building the future of residential finishing.
          </p>
        </div>

        <div className="flex flex-col items-center gap-2 text-sm text-ink-light sm:items-end">
          {/* Placeholder contact channels — update with live handles before sharing publicly */}
          <a href="mailto:hello@finishmatch.app" className="transition-colors hover:text-primary">
            hello@finishmatch.app
          </a>
          <a
            href="https://instagram.com/finishmatch"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-primary"
          >
            @finishmatch
          </a>
        </div>
      </div>

      <p className="mt-8 text-center text-xs text-ink-light/70">
        © {year} FinishMatch. All rights reserved.
      </p>
    </footer>
  );
}
