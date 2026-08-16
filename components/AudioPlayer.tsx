"use client";
import { useEffect, useState } from "react";

export default function AudioPlayer({ src, filename }: { src: string; filename?: string }) {
  const [objectUrl, setObjectUrl] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    async function makeBlob() {
      if (!src) return;
      if (src.startsWith("data:")) {
        // convert data URL to blob
        const res = await fetch(src);
        const blob = await res.blob();
        if (!mounted) return;
        setObjectUrl(URL.createObjectURL(blob));
      } else {
        setObjectUrl(src);
      }
    }
    makeBlob();
    return () => {
      mounted = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [src]);

  const downloadHref = objectUrl || src;

  return (
    <div>
      <audio controls src={objectUrl || src} className="w-full" />
      <div className="mt-2 flex items-center gap-3">
        <a className="text-emerald-600" href={downloadHref} download={filename || "clip.wav"}>Download</a>
        <a className="text-slate-600" href={downloadHref} target="_blank" rel="noreferrer">Open in new tab</a>
      </div>
    </div>
  );
}
