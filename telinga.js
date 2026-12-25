/* Pengenal suara yang berjalan di perangkat pengunjung (Moonshine tiny dari Useful Sensors, lisensi MIT), dipisah supaya halamannya tidak tersendat. */
const LIBRARY = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/dist/transformers.min.js";
const MODEL = "onnx-community/moonshine-tiny-ONNX";
const RATE = 16000;
let hear = null;

/** Rekaman panjang dipotong di jeda paling sunyi, paling lama 10 detik per potong. Tanpa ini memorinya melonjak dan tabnya bisa mati. */
function parts(audio) {
  const MAX = 10 * RATE, MIN = 5 * RATE, WIN = 0.2 * RATE, out = [];
  let from = 0;
  while (audio.length - from > MAX) {
    let best = from + MAX, low = Infinity;
    for (let at = from + MIN; at + WIN <= from + MAX; at += WIN / 4) {
      let sum = 0;
      for (let i = at; i < at + WIN; i++) sum += audio[i] * audio[i];
      if (sum <= low) { low = sum; best = at + WIN / 2; }
    }
    out.push(audio.subarray(from, best));
    from = best;
  }
  out.push(audio.subarray(from));
  return out.filter((x) => x.length > 0.1 * RATE);
}

self.onmessage = async ({ data }) => {
  if (data.type === "muat") {
    const sizes = new Map();
    try {
      // Dimuat di sini, bukan di baris pertama: impor di baris pertama ikut aturan keamanan halaman dan ditolak.
      const { pipeline, env } = await import(LIBRARY);
      env.allowLocalModels = false;
      hear = await pipeline("automatic-speech-recognition", MODEL, {
        device: "wasm",
        dtype: "q8",
        progress_callback: (p) => {
          if (p.status !== "progress" || !p.total) return;
          sizes.set(p.file, [p.loaded, p.total]);
          let got = 0, sum = 0;
          for (const [a, b] of sizes.values()) { got += a; sum += b; }
          self.postMessage({ type: "maju", part: Math.min(1, got / Math.max(28e6, sum)) });
        }
      });
      await hear(new Float32Array(RATE)); // pemanasan, supaya ucapan pertama tidak lambat
      self.postMessage({ type: "siap" });
    } catch (e) {
      self.postMessage({ type: "gagal", message: "Pengenal suara belum berhasil disiapkan." });
      console.error(e);
    }
    return;
  }
  if (data.type === "tulis") {
    try {
      let top = 0;
      for (const x of data.audio) top = Math.max(top, Math.abs(x));
      if (top > 0.002) { const up = Math.min(12, 0.7 / top); for (let i = 0; i < data.audio.length; i++) data.audio[i] *= up; } // suara pelan dikeraskan
      const texts = [];
      for (const part of parts(data.audio)) {
        // Bawaan pustakanya 6 potong kata per detik dibulatkan ke bawah, jadi ujung kalimat pendek bisa terpotong.
        const out = await hear(part, { max_new_tokens: Math.ceil(part.length / RATE * 7) + 6 });
        texts.push(String(out.text || "").trim());
      }
      const text = texts.filter((x) => x && !/^[\[(].*[\])]$/.test(x)).join(" ");
      self.postMessage({ type: "teks", id: data.id, text });
    } catch (e) { self.postMessage({ type: "teks", id: data.id, error: String(e && e.message || e) }); }
  }
};
