export default function Home() {
  return (
    <main className="min-h-screen bg-stone-950 text-stone-100 flex items-center justify-center">
      <section className="text-center space-y-6 px-6">
        <p className="text-xl tracking-[0.4em] text-emerald-300">
          BREATHE
        </p>

        <h1 className="text-5xl md:text-7xl font-serif">
          Way of the Monk
        </h1>

        <p className="text-stone-400 max-w-xl mx-auto">
          Every master was once a student. Every journey begins on the Wandering Isle.
        </p>

        <button className="border border-emerald-400/50 px-6 py-3 rounded-full text-emerald-200 hover:bg-emerald-400/10 transition">
          Enter the Temple
        </button>
      </section>
    </main>
  );
}