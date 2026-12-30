/* Memutuskan bagian mana dari suara mikrofon yang berisi ucapan orang, bukan kipas, motor, atau musik.
   Hitungannya mengikuti Silero VAD v6 (lisensi MIT), sama dengan yang dipakai server.py. Bobotnya ada di dengar.bin, dibuat oleh buat-dengar.py.
   Satu bingkai berisi 512 sampel 16 kHz (32 milidetik) dan butuh kurang dari 1 milidetik. */
const Dengar = (() => {
  "use strict";
  const BINS = 129, SPAN = 256, HOP = 128, KEEP = 64, SIZE = 512;
  const SHAPE = [[128, 129, 3], [64, 128, 3], [64, 64, 3], [128, 64, 3]]; // keluaran, masukan, lebar
  let net = null, opening = null;

  function unpack(buffer) {
    let at = 0;
    const take = (rows, cols) => {
      const scale = new Float32Array(buffer, at, rows), bias = new Float32Array(buffer, at + rows * 4, rows).slice(), raw = new Int8Array(buffer, at + rows * 8, rows * cols), w = new Float32Array(rows * cols);
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) w[r * cols + c] = raw[r * cols + c] * scale[r];
      at += rows * 8 + Math.ceil(rows * cols / 4) * 4;
      return { w, bias, rows, cols };
    };
    // Bobot konvolusi disusun ulang menjadi [keluaran][lebar][masukan], supaya isi yang dikalikan selalu berurutan di memori.
    const conv = SHAPE.map(([o, i, k]) => { const l = take(o, i * k), w = new Float32Array(l.w.length); for (let r = 0; r < o; r++) for (let n = 0; n < i; n++) for (let j = 0; j < k; j++) w[(r * k + j) * i + n] = l.w[(r * i + n) * k + j]; return { w, bias: l.bias, rows: o, inputs: i }; });
    const wx = take(512, 128), wh = take(512, 128), last = take(1, 128);
    const hann = Float32Array.from({ length: SPAN }, (_, n) => 0.5 - 0.5 * Math.cos(2 * Math.PI * n / SPAN));
    const cos = Float32Array.from({ length: SPAN / 2 }, (_, n) => Math.cos(2 * Math.PI * n / SPAN)), sin = Float32Array.from({ length: SPAN / 2 }, (_, n) => -Math.sin(2 * Math.PI * n / SPAN));
    const flip = Uint8Array.from({ length: SPAN }, (_, n) => { let r = 0; for (let i = 0; i < 8; i++) if (n >> i & 1) r |= 128 >> i; return r; });
    return { conv, wx, wh, last, hann, cos, sin, flip };
  }
  function load(url = "dengar.bin") {
    opening = opening || fetch(url).then((r) => { if (!r.ok) throw new Error("dengar"); return r.arrayBuffer(); }).then((b) => { net = unpack(b); });
    opening.catch(() => { opening = null; });
    return opening;
  }

  /** x: [waktu][saluran]. Lapisan konvolusi selebar 3 dengan tepi nol, lalu ReLU. */
  function layer({ w, bias, rows, inputs }, x, time, stride) {
    const steps = Math.floor((time - 1) / stride) + 1, y = new Float32Array(rows * steps);
    for (let t = 0; t < steps; t++) for (let o = 0; o < rows; o++) {
      let sum = bias[o];
      for (let k = 0; k < 3; k++) {
        const from = t * stride + k - 1;
        if (from < 0 || from >= time) continue;
        const a = (o * 3 + k) * inputs, b = from * inputs;
        for (let i = 0; i < inputs; i++) sum += w[a + i] * x[b + i];
      }
      y[t * rows + o] = sum > 0 ? sum : 0;
    }
    return [y, steps];
  }
  /** Besar tiap frekuensi dari 256 sampel, dengan transformasi Fourier cepat. */
  const re = new Float32Array(SPAN), im = new Float32Array(SPAN);
  function spectrum(input, at, out, to) {
    for (let n = 0; n < SPAN; n++) { re[net.flip[n]] = input[at + n] * net.hann[n]; im[n] = 0; }
    for (let half = 1; half < SPAN; half *= 2) for (let a = 0, skip = SPAN / 2 / half; a < SPAN; a += half * 2) for (let j = 0; j < half; j++) {
      const c = net.cos[j * skip], s = net.sin[j * skip], p = a + j, q = p + half, x = re[q] * c - im[q] * s, y = re[q] * s + im[q] * c;
      re[q] = re[p] - x; im[q] = im[p] - y; re[p] += x; im[p] += y;
    }
    for (let k = 0; k < BINS; k++) out[to + k] = Math.sqrt(re[k] * re[k] + im[k] * im[k]);
  }
  const squash = (v) => 1 / (1 + Math.exp(-v));

  /** Satu pendengar untuk satu rekaman, karena ia mengingat bingkai sebelumnya. push(512 sampel) mengembalikan peluang ucapan 0 sampai 1. */
  function listener() {
    const input = new Float32Array(KEEP + SIZE + KEEP);
    let h = new Float32Array(128), c = new Float32Array(128);
    return function push(frame) {
      input.copyWithin(0, SIZE, SIZE + KEEP); // 64 sampel terakhir dari bingkai sebelumnya
      input.set(frame, KEEP);
      const end = KEEP + SIZE;
      for (let i = 0; i < KEEP; i++) input[end + i] = input[end - 2 - i];
      let time = 4, x = new Float32Array(BINS * time);
      for (let t = 0; t < 4; t++) spectrum(input, t * HOP, x, t * BINS);
      net.conv.forEach((l, i) => { [x, time] = layer(l, x, time, i === 1 || i === 2 ? 2 : 1); });
      const wx = net.wx.w, wh = net.wh.w, was = h;
      const gate = (r) => { let s = net.wx.bias[r] + net.wh.bias[r]; const a = r * 128; for (let i = 0; i < 128; i++) s += wx[a + i] * x[i] + wh[a + i] * was[i]; return s; };
      const nh = new Float32Array(128), nc = new Float32Array(128);
      // Urutan ONNX: pintu masuk, keluar, lupa, isi
      for (let i = 0; i < 128; i++) { nc[i] = squash(gate(256 + i)) * c[i] + squash(gate(i)) * Math.tanh(gate(384 + i)); nh[i] = squash(gate(128 + i)) * Math.tanh(nc[i]); }
      h = nh; c = nc;
      let out = net.last.bias[0];
      for (let i = 0; i < 128; i++) if (h[i] > 0) out += net.last.w[i] * h[i];
      return squash(out);
    };
  }
  return { load, listener, SIZE, get ready() { return !!net; } };
})();
if (typeof module !== "undefined") module.exports = Dengar;
