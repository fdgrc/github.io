export default function GalleryPage() {
  return (
    <div className="mt-6">
      <h2 className="text-xl font-semibold">Gallery (placeholder)</h2>
      <p className="text-slate-600 mt-2">Saved clips will appear here. For the MVP demo, clip persistence is not enabled. I can connect Supabase or S3 to store clips and show them here.</p>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card">
          <strong>Example clip</strong>
          <p className="text-slate-500 text-sm">Prompt: soft piano loop</p>
          <p className="text-slate-500 text-sm mt-2">Saved by: demo</p>
        </div>
        <div className="card">
          <strong>Example clip</strong>
          <p className="text-slate-500 text-sm">Prompt: vocal phrase</p>
          <p className="text-slate-500 text-sm mt-2">Saved by: demo</p>
        </div>
      </div>
    </div>
  );
}
