type LandingIntroProps = {
  onEnter: () => void;
};

export function LandingIntro({ onEnter }: LandingIntroProps) {
  return (
    <section className="absolute inset-0 z-20 flex items-center justify-center">
      <div className="text-center px-6">
        <p className="mb-6 text-sm tracking-[0.5em] text-emerald-300">
          BREATHE
        </p>

        <h1 className="text-5xl md:text-7xl font-serif">Way of the Monk</h1>

        <p className="mx-auto mt-6 max-w-xl text-stone-400">
          Every journey begins with a single step.
        </p>

        <button
  onClick={onEnter}
  className="group relative mt-10 overflow-hidden rounded-sm border border-amber-400/70 bg-stone-950/70 px-10 py-4 text-sm uppercase tracking-[0.35em] text-amber-200 shadow-[0_0_35px_rgba(16,185,129,0.25)] transition duration-500 hover:border-emerald-300 hover:text-emerald-100 hover:shadow-[0_0_55px_rgba(16,185,129,0.45)]"
>
  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-400/20 to-transparent opacity-0 transition duration-700 group-hover:translate-x-full group-hover:opacity-100" />

  <span className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-amber-300 to-transparent" />
  <span className="absolute inset-x-4 bottom-0 h-px bg-gradient-to-r from-transparent via-amber-300 to-transparent" />

  <span className="relative">Enter the Temple</span>
</button>
      </div>
    </section>
  );
}