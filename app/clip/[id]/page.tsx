export default function ClipPage({ params }: { params: { id: string } }) {
  const id = params.id;
  return (
    <div className="mt-6">
      <h2 className="text-xl font-semibold">Clip {id}</h2>
      <p className="text-slate-600 mt-2">This is a placeholder detail page. In a full build this would fetch the clip record and audio URL from a DB/storage and show playback, metadata, and share links.</p>
    </div>
  );
}
