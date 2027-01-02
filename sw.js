/* Membuat SpeakFlow langsung terbuka di kunjungan berikutnya, dan tetap bisa dipakai saat internetnya putus.
   Halaman dan kodenya disimpan sekaligus per versi, rekaman disimpan setelah sekali didengar. Daftarnya diisi bangun.py. */
"use strict";
const VERSI = "9a3a6f82"; //
const HALAMAN = "2733144b"; // sidik index.html
const INTI = ["styles.css?v=0b631242", "learn.css?v=0832cccf", "fokus.css?v=a32c4fdd", "bedah-latih.css?v=a0fffeb7", "bukti.css?v=70346c66", "data.js?v=0d6be99b", "camp.js?v=d1fe4cb8", "grammar.js?v=91703464", "sambung.js?v=70e8085d", "coach-core.js?v=6be528aa", "suara.js?v=f709e2a9", "suara-ada.js?v=ab51332b", "dengar.js?v=4db80afb", "ears.js?v=99d2d1a4", "talk.js?v=b2fa3b91", "course.js?v=b7b64a25", "stories.js?v=ae61b492", "vocab.js?v=f1943ec9", "verbs.js?v=b73d9c4a", "toefl.js?v=280ef791", "model.js?v=fcefcedc", "struktur-b.js?v=04662daf", "struktur.js?v=696b948b", "reading.js?v=db3d1ff1", "reading-itp.js?v=16298246", "itp.js?v=b504d7c2", "bacaan.js?v=6af1bb22", "jalur.js?v=3a76d0c6", "learn-core.js?v=0197f839", "pola.js?v=3c07081f", "bahas.js?v=42f4d91b", "langkah.js?v=78d42ed1", "arti-pilihan.js?v=b9624239", "jebakan.js?v=e4e8d4c6", "kupas.js?v=6c63460d", "bab-baca.js?v=9fe2b0e0", "kosa.js?v=3e644e54", "play.js?v=a5b71e7a", "coret.js?v=96495397", "pdf.js?v=3b790c02", "fokus.js?v=3f3f86ad", "bedah-latih.js?v=43cec877", "bukti.js?v=87082f45", "exam.js?v=da806111", "baca.js?v=37c41025", "speaking-b.js?v=6dc08cdd", "speaking.js?v=2506d94b", "harian-b.js?v=39cfbb5a", "harian.js?v=757ffdc6", "speak-core.js?v=991105e8", "speaking-art.js?v=1349c4bd", "speak.js?v=487af367", "learn.js?v=dc178832", "cek.js?v=e1ece2e3", "app.js?v=a55192b8", "bahas/aposisi.js?v=178ee61f", "bahas/ar.js?v=3abb3a3f", "bahas/banding.js?v=b3baa313", "bahas/bd.js?v=9e7da5aa", "bahas/benda.js?v=d8fcb8fb", "bahas/gt.js?v=9776ddc0", "bahas/hb.js?v=e976875b", "bahas/inversi.js?v=04ec08ae", "bahas/jl.js?v=bea9fde0", "bahas/jm.js?v=fcb44735", "bahas/kt.js?v=4d09f0d7", "bahas/lb.js?v=ce3e628c", "bahas/paralel.js?v=1ea3f72d", "bahas/partisip.js?v=69121746", "bahas/pl.js?v=62d81b4f", "bahas/pr.js?v=9bdd38a7", "bahas/sambung.js?v=c9f3acd0", "bahas/sifat.js?v=7c7e91de", "bahas/subjek.js?v=3800794a", "bahas/susun.js?v=062fa90f", "bahas/sv.js?v=ff611b30", "bahas/ti.js?v=ee584433", "bahas/toing.js?v=8ce50e5e", "bahas/ur.js?v=448c96aa", "bahas/vb.js?v=bbbf5e84", "bahas/verb.js?v=6faed086", "bahas-baca/h1.js?v=2c96ef17", "bahas-baca/h2.js?v=d8ad2e37", "bahas-baca/h3.js?v=aaca1a34", "bahas-baca/h4.js?v=0edd3ab3", "bahas-baca/h5.js?v=f607fb14", "bahas-baca/h6.js?v=a84f7ce1", "bahas-baca/p1.js?v=ab03fa42", "bahas-baca/p2.js?v=dae3a81e", "bahas-baca/p3.js?v=26dd21da", "bahas-baca/p4.js?v=2367898d", "bahas-baca/p5.js?v=5b3c08a7", "bahas-baca/p6.js?v=2c8512d0", "jalur-baca/b01.js?v=e1f61a78", "jalur-baca/b02.js?v=dac5ddc2", "jalur-baca/b03.js?v=3ad3904f", "jalur-baca/b04.js?v=6febd9fe", "jalur-baca/b05.js?v=39f785f5", "jalur-baca/b06.js?v=2f606c1e", "jalur-baca/b07.js?v=4e650ebd", "jalur-baca/b08.js?v=757d9fe1", "jalur-baca/b09.js?v=db39e9f3", "jalur-baca/b10.js?v=daaeefb3", "jalur-baca/b11.js?v=91462d0f", "jalur-baca/b12.js?v=721670d5", "jalur-baca/b13.js?v=59ba351c", "jalur-baca/b14.js?v=1f747d88", "jalur-baca/b15.js?v=d71423a2", "jalur-baca/b16.js?v=e668f915", "jalur-baca/parafrase.js?v=5845a4c5", "sans.woff2", "serif.woff2", "dengar.bin", "ikon-32.png", "ikon-192.png", "speakflow.webmanifest"]; //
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
