export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-slate-900 text-white p-6">
      <div className="max-w-xl text-center space-y-4">
        <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-950/60 border border-emerald-800 rounded-full">
          ReviewHub Nepal
        </span>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Turn Happy Customers Into Google Reviews
        </h1>
        <p className="text-slate-400 text-base sm:text-lg">
          Helping restaurants, cafés, salons, clinics, and gyms across Nepal build a 5-star reputation effortlessly.
        </p>
        <div className="pt-4">
          <button className="px-6 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold transition-colors duration-200">
            Get Started
          </button>
        </div>
      </div>
    </main>
  );
}