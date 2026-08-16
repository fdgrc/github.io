import { NextResponse } from "next/server";

function generateSineWavBase64({ duration = 2, freq = 440, sampleRate = 16000 }: { duration?: number; freq?: number; sampleRate?: number }) {
  const samples = sampleRate * duration;
  const buffer = new Float32Array(samples);
  for (let i = 0; i < samples; i++) {
    buffer[i] = Math.sin(2 * Math.PI * freq * (i / sampleRate)) * 0.3;
  }

  // convert float32 [-1..1] to 16-bit PCM
  const wavBuffer = new ArrayBuffer(44 + samples * 2);
  const view = new DataView(wavBuffer);

  function writeString(view: DataView, offset: number, str: string) {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  }

  /* RIFF identifier */
  writeString(view, 0, "RIFF");
  view.setUint32(4, 36 + samples * 2, true);
  writeString(view, 8, "WAVE");
  writeString(view, 12, "fmt ");
  view.setUint32(16, 16, true); // subchunk1Size
  view.setUint16(20, 1, true); // PCM format
  view.setUint16(22, 1, true); // mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true); // byteRate (sampleRate * bytesPerSample)
  view.setUint16(32, 2, true); // blockAlign
  view.setUint16(34, 16, true); // bitsPerSample
  writeString(view, 36, "data");
  view.setUint32(40, samples * 2, true);

  // write samples
  let offset = 44;
  for (let i = 0; i < samples; i++, offset += 2) {
    let s = Math.max(-1, Math.min(1, buffer[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }

  const nodeBuffer = Buffer.from(wavBuffer);
  return nodeBuffer.toString("base64");
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const prompt = (body.prompt || "demo tone").slice(0, 300);
    const base64 = generateSineWavBase64({ duration: 3, freq: 440 });
    const dataUrl = `data:audio/wav;base64,${base64}`;
    const id = Math.random().toString(36).slice(2, 9);
    return NextResponse.json({ id, prompt, audio: dataUrl });
  } catch (err) {
    return NextResponse.json({ error: "invalid request" }, { status: 400 });
  }
}
