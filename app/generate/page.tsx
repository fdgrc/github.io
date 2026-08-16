"use client";
import { useState } from "react";
import AudioPlayer from "../../components/AudioPlayer";

export default function GeneratePage() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [clip, setClip] = useState<{ id: string; prompt: string; audioDataUrl: string } | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setClip(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt })
      });
      const data = await res.json();
      setClip({ id: data.id, prompt: data.prompt, audioDataUrl: data.audio });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-6">
      <h2 className="text-xl font-semibold">Generate a short clip</h2>
      <form onSubmit={onSubmit} className="mt-4 space-y-4">
        <textarea className="w-full p-3 border rounded" rows={4} value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="Describe the audio (e.g., 'soft piano loop with reverb')"></textarea>
        <div>
          <button className="btn" type="submit" disabled={loading}>{loading ? "Generating…" : "Generate"}</button>
        </div>
      </form>

      {clip && (
        <div className="mt-6 card">
          <h3 className="font-semibold">Result</h3>
          <p className="text-slate-600 text-sm mt-1">Prompt: {clip.prompt}</p>
          <div className="mt-4">
            <AudioPlayer src={clip.audioDataUrl} filename={`clip-${clip.id}.wav`} />
          </div>
        </div>
      )}
    </div>
  );
}
