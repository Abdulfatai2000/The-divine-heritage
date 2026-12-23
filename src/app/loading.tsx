export default function RootLoading() {
  return (
    <div
      role="status"
      aria-label="Loading The Divine Heritage"
      className="aurora grid-overlay relative flex min-h-[72vh] flex-col items-center justify-center overflow-hidden px-6 py-24 text-center text-ink-foreground"
    >
      <div aria-hidden="true" className="aurora-orb pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-gold/25 blur-3xl" />
      <div className="loading-fade relative z-[2] flex flex-col items-center">
        <span aria-hidden="true" className="clip-tag flex h-16 w-16 items-center justify-center bg-gradient-to-br from-primary to-gold font-display text-lg font-bold tracking-[0.18em] text-white shadow-glow">
          DH
        </span>
        <p className="mt-9 font-sans text-[0.68rem] font-bold uppercase tracking-[0.42em] text-gold-soft">The</p>
        <p className="mt-2 font-display text-4xl font-bold uppercase leading-none tracking-tight sm:text-5xl">
          Divine <span className="text-gradient">Heritage</span>
        </p>
        <div aria-hidden="true" className="mt-10 h-1 w-52 overflow-hidden bg-white/15">
          <div className="loading-line h-full w-2/5 bg-gradient-to-r from-gold-soft to-primary" />
        </div>
        <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-ink-foreground/70">Loading</p>
      </div>
    </div>
  );
}
