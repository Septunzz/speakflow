/* Membuat SpeakFlow langsung terbuka di kunjungan berikutnya, dan tetap bisa dipakai saat internetnya putus.
   Halaman dan kodenya disimpan sekaligus per versi, rekaman disimpan setelah sekali didengar. Daftarnya diisi bangun.py. */
"use strict";
const VERSI = "a8099587"; //
const HALAMAN = "6dbfd044"; // sidik index.html
const INTI = ["styles.css?v=0b631242", "learn.css?v=5d7c2dfe", "data.js?v=0d6be99b", "camp.js?v=d1fe4cb8", "grammar.js?v=91703464", "sambung.js?v=70e8085d", "coach-core.js?v=6be528aa", "suara.js?v=f709e2a9", "suara-ada.js?v=be5c7e19", "dengar.js?v=4db80afb", "ears.js?v=99d2d1a4", "talk.js?v=b2fa3b91", "course.js?v=b7b64a25", "stories.js?v=ae61b492", "vocab.js?v=f1943ec9", "verbs.js?v=b73d9c4a", "toefl.js?v=280ef791", "model.js?v=fcefcedc", "struktur-b.js?v=ed8f426f", "struktur.js?v=9cd0faf2", "reading.js?v=5102b9a5", "reading-itp.js?v=0057daa5", "itp.js?v=d9ca7bde", "bacaan.js?v=6af1bb22", "learn-core.js?v=41996fee", "kenapa.js?v=d969894b", "arti-pilihan.js?v=86b5b7a1", "jebakan.js?v=e4e8d4c6", "play.js?v=34121d21", "coret.js?v=96495397", "pdf.js?v=bcb0a38e", "exam.js?v=0ca9ea38", "baca.js?v=37c41025", "speaking-b.js?v=6dc08cdd", "speaking.js?v=2506d94b", "harian-b.js?v=39cfbb5a", "harian.js?v=757ffdc6", "speak-core.js?v=991105e8", "speaking-art.js?v=1349c4bd", "speak.js?v=487af367", "learn.js?v=19a61719", "cek.js?v=e1ece2e3", "app.js?v=a55192b8", "sans.woff2", "serif.woff2", "dengar.bin", "ikon-32.png", "ikon-192.png", "speakflow.webmanifest"]; //
const RUMAH = `inti-${VERSI}`, PAKET = "paket", SUARA = "suara", MOST = 4000;
const ROOT = new URL("./", self.location).href;

const sign = async (r) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", await r.arrayBuffer()))].slice(0, 4).map((b) => b.toString(16).padStart(2, "0")).join("");
/** Mengambil satu berkas dan memastikan isinya memang versi ini. Sesaat setelah situs diperbarui, server masih bisa memberi isi yang lama. */
async function take(name, want) {
  const url = new URL(name, ROOT).href, kept = name.includes("?v=") && await caches.match(url);
  for (const from of [kept, "default", "reload"]) {
    if (!from) continue;
    const r = typeof from === "string" ? await fetch(url, { cache: from }) : from;
    if (r.ok && (!want || await sign(r.clone()) === want)) return [url, r];
  }
  throw new Error(`belum versi ini: ${name}`);
}

self.addEventListener("install", (e) => e.waitUntil((async () => {
  const all = await Promise.all([take("./", HALAMAN), ...INTI.map((n) => take(n, (n.split("?v=")[1])))]);
  const box = await caches.open(RUMAH);
  await Promise.all(all.map(([url, r]) => box.put(url, r)));
  await self.skipWaiting();
})()));

self.addEventListener("activate", (e) => e.waitUntil((async () => {
  // Hanya simpanan halaman yang lama. Pengenal suara yang diunduh telinga.js punya tempat sendiri dan tidak disentuh.
  await Promise.all((await caches.keys()).filter((n) => n.startsWith("inti-") && n !== RUMAH).map((n) => caches.delete(n)));
  await self.clients.claim();
})()));

/** Halaman selalu dari internet kalau bisa, supaya yang terbuka versi terbaru. Kalau dua detik belum datang, yang tersimpan dipakai dulu. */
async function page(q) {
  const kept = await caches.match(ROOT), net = fetch(q);
  if (!kept) return net;
  return Promise.race([net.then((r) => (r.ok ? r : kept), () => kept), new Promise((ok) => setTimeout(() => ok(kept), 2000))]);
}
async function keep(q, box) {
  const kept = await caches.match(q);
  if (kept) return kept;
  const r = await fetch(q);
  if (r.status === 200) {
    const copy = r.clone();
    caches.open(box).then(async (c) => {
      const path = new URL(q.url).pathname;
      if (box === PAKET) await Promise.all((await c.keys()).filter((x) => new URL(x.url).pathname === path).map((x) => c.delete(x))); // versi lama paket yang sama
      await c.put(q, copy);
      if (box === SUARA && Math.random() < 0.02) { const all = await c.keys(); await Promise.all(all.slice(0, Math.max(0, all.length - MOST)).map((x) => c.delete(x))); }
    }).catch(() => {}); // penyimpanan penuh: rekamannya tetap diputar, hanya tidak disimpan
  }
  return r;
}

self.addEventListener("fetch", (e) => {
  const q = e.request;
  if (q.method !== "GET" || !q.url.startsWith(ROOT) || q.headers.has("range")) return;
  const name = q.url.slice(ROOT.length).split(/[?#]/)[0];
  if (q.mode === "navigate") { if (name === "" || name === "index.html") e.respondWith(page(q)); return; }
  if (/^suara\/.+\.mp3$/.test(name)) return e.respondWith(keep(q, SUARA));
  if (/\.onnx$/.test(name)) return; // disimpan sendiri oleh telinga.js
  if (/[?&]v=/.test(q.url)) return e.respondWith(keep(q, PAKET));
  e.respondWith(caches.match(q).then((r) => r || fetch(q)));
});
