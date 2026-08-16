export default function Home() {
  return (
    <div className="mt-8">
      <div className="card">
        <h2 className="text-2xl font-bold">fdgrc Audio</h2>
        <p className="mt-2 text-slate-600">Create short audio clips from prompts, play them instantly, download, and later save/share.</p>
        <div className="mt-4">
          <a className="btn" href="/generate">Try generate</a>
          <a className="ml-3 text-emerald-600" href="/gallery">Open gallery</a>
        </div>
      </div>

      <section className="mt-8">
        <h3 className="text-xl font-semibold">Create and share short personalized audio clips</h3>
        <p className="text-slate-600 mt-2">This demo synthesizes a short test tone so you can try the UI without an API key. When ready, integrate a real provider and persistent storage.</p>
      </section>
    </div>
  );
}
