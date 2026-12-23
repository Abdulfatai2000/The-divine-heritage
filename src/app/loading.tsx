export default function RootLoading() {
  return (
    <div
      role="status"
      aria-label="Loading The Divine Heritage"
      className="grain relative flex min-h-[72vh] flex-col items-center justify-center overflow-hidden bg-ink px-6 py-24 text-center text-ink-foreground"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.14]"
        style={{ backgroundImage: "url('/images/general/heritage-study-bg.jpg')" }}
      />
      <div className="loading-fade relative z-[2] flex flex-col items-center">
        <span
          aria-hidden="true"
          className="flex h-16 w-16 items-center justify-center border border-gold/60 font-serif text-lg tracking-[0.22em] text-gold-soft"
        >
          DH
        </span>
        <p className="mt-8 font-sans text-[0.65rem] font-semibold uppercase tracking-[0.4em] text-gold-soft">
          The
        </p>
        <p className="mt-2 font-serif text-3xl leading-none sm:text-4xl">
          Divine <span className="italic text-gold-soft">Heritage</span>
        </p>
        <div aria-hidden="true" className="mt-10 h-px w-44 overflow-hidden bg-white/15">
          <div className="loading-line h-full w-full bg-gold" />
        </div>
        <p className="mt-6 font-reading text-sm italic text-ink-foreground/65">
          Preparing the next page…
        </p>
      </div>
    </div>
  );
}
