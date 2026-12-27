/* Gambar garis untuk latihan Speaking: posisi mulut dari samping dan enam gambar yang diceritakan. Warnanya mengikuti tema halaman. */
const SpeakArt = (() => {
  "use strict";

  // ---------- Mulut dari samping, menghadap ke kiri, dan bibir dari depan ----------
  /** top: garis atas lidah dari ujung ke pangkal. gap: jarak bibir. out: bibir maju (plus) atau melebar (minus). front: lebar dan tinggi celah bibir dari depan. */
  const MOUTH = {
    th: { top: [[54, 91], [66, 89], [90, 90], [116, 92], [142, 104], [158, 126]], gap: 13, front: [24, 8], see: "lidah", at: 0, note: "Ujung lidah di antara gigi" },
    s: { top: [[77, 80], [92, 79], [114, 86], [140, 100], [158, 124]], gap: 8, front: [27, 5], see: "gigi", at: 0, note: "Ujung lidah dekat gusi, celahnya sempit" },
    sh: { top: [[88, 78], [102, 66], [122, 68], [144, 90], [158, 122]], gap: 10, out: 8, front: [14, 10], see: "gigi", at: 1, note: "Lidah agak mundur, bibir maju" },
    ch: { top: [[80, 72], [96, 65], [118, 70], [142, 90], [158, 122]], gap: 10, out: 8, front: [14, 10], see: "gigi", at: 0, note: "Lidah menempel dulu, lalu dilepas" },
    stop: { top: [[78, 72], [90, 82], [112, 92], [140, 104], [158, 126]], gap: 9, front: [21, 7], at: 0, note: "Ujung lidah menempel di gusi atas, lalu dilepas" },
    fv: { top: [[80, 106], [96, 101], [122, 102], [146, 112], [158, 130]], gap: 3, bite: true, front: [23, 5], see: "gigi", mark: [60, 88], note: "Gigi atas menyentuh bibir bawah" },
    r: { top: [[97, 72], [106, 74], [113, 88], [128, 97], [146, 106], [158, 126]], gap: 11, out: 6, front: [15, 8], at: 0, note: "Ujung lidah naik, tidak menyentuh apa pun" },
    ae: { top: [[74, 114], [92, 108], [116, 107], [142, 115], [158, 134]], gap: 26, out: -3, front: [27, 19], see: "gigi", at: 1, note: "Rahang turun, mulut terbuka lebar" },
    ah: { top: [[78, 109], [96, 103], [122, 98], [144, 106], [158, 128]], gap: 17, front: [21, 11], at: 2, note: "Lidah santai di tengah" },
    ii: { top: [[73, 94], [86, 76], [106, 64], [128, 74], [148, 98], [158, 124]], gap: 8, out: -4, front: [31, 6], see: "gigi", at: 2, note: "Lidah tinggi di depan, bibir seperti tersenyum" },
    uu: { top: [[90, 106], [104, 98], [124, 74], [142, 68], [154, 84], [160, 120]], gap: 8, out: 12, front: [8, 8], at: 3, note: "Lidah tinggi di belakang, bibir bulat dan maju" },
    er: { top: [[82, 98], [96, 87], [116, 81], [138, 90], [152, 106], [158, 128]], gap: 10, front: [17, 7], at: 2, note: "Lidah di tengah, sedikit melengkung" },
    ei: { top: [[74, 100], [88, 88], [108, 83], [130, 91], [148, 106], [158, 128]], gap: 13, out: -3, front: [27, 9], at: 2, rise: true, note: "Mulai dari e, lalu lidah naik ke i" }
  };

  /** Garis halus lewat titik-titik. */
  const curve = (pts) => pts.slice(1).reduce((d, p, i) => {
    const a = pts[i - 1] || pts[i], b = pts[i], c = pts[i + 2] || p;
    const n = (v) => v.toFixed(1);
    return `${d} C${n(b[0] + (p[0] - a[0]) / 6)} ${n(b[1] + (p[1] - a[1]) / 6)} ${n(p[0] - (c[0] - b[0]) / 6)} ${n(p[1] - (c[1] - b[1]) / 6)} ${n(p[0])} ${n(p[1])}`;
  }, `M${pts[0].join(" ")}`);

  function lips([w, h], see) {
    const inner = `M${-w} 0 C${-w * 0.6} ${-h * 1.3} ${w * 0.6} ${-h * 1.3} ${w} 0 C${w * 0.6} ${h * 1.3} ${-w * 0.6} ${h * 1.3} ${-w} 0 Z`;
    const teeth = `<path class="tooth" d="M${-w * 0.7} ${-h * 0.72} C${-w * 0.3} ${-h} ${w * 0.3} ${-h} ${w * 0.7} ${-h * 0.72} V${see === "lidah" ? -h * 0.25 : h * 0.1} H${-w * 0.7} Z"/>`;
    return `<g transform="translate(244 ${138 - Math.max(0, h - 11)})"><path class="lip" d="M${-w - 9} 0 C${-w * 0.7 - 4} ${-h - 8} -9 ${-h - 13} 0 ${-h - 8} C9 ${-h - 13} ${w * 0.7 + 4} ${-h - 8} ${w + 9} 0 C${w * 0.6 + 4} ${h + 15} ${-w * 0.6 - 4} ${h + 15} ${-w - 9} 0 Z"/>
      <path class="paper" d="${inner}"/>${see ? teeth : ""}${see === "lidah" ? `<path class="tongue" d="M${-w * 0.55} ${h * 0.15} C${-w * 0.3} ${-h * 0.5} ${w * 0.3} ${-h * 0.5} ${w * 0.55} ${h * 0.15} C${w * 0.3} ${h * 0.75} ${-w * 0.3} ${h * 0.75} ${-w * 0.55} ${h * 0.15} Z"/>` : ""}</g>`;
  }

  function mouth(kind) {
    const m = MOUTH[kind];
    if (!m) return "";
    const o = m.out || 0, L = 84 + m.gap, j = Math.max(0, m.gap - 10) * 0.75; // L: bibir bawah, j: rahang turun
    const bx = m.bite ? 9 : 0;                                              // f dan v: bibir bawah ditarik ke bawah gigi atas
    const tip = m.top[0], end = m.top[m.top.length - 1];
    const tongue = `${curve(m.top)} C162 ${end[1] + 16} 160 158 156 ${164 + j} L104 ${164 + j} C98 ${148 + j} ${tip[0] + 14} ${Math.max(tip[1] + 30, 128 + j)} ${tip[0] + 3} ${tip[1] + 11} C${tip[0] - 4} ${tip[1] + 8} ${tip[0] - 4} ${tip[1] + 2} ${tip[0]} ${tip[1]} Z`;
    const [nx, ny] = m.mark || m.top[m.at];
    return `<svg class="art mouth" viewBox="0 0 300 186" role="img" aria-label="Posisi mulut. ${m.note}.">
      <path class="soft" d="M70 70 C76 73 80 70 84 65 C92 54 108 49 124 50 C142 51 154 60 162 72 C166 80 166 88 162 92 M180 56 C184 92 180 130 182 180"/>
      <path d="M50 14 C45 30 34 42 28 50 C25 56 34 60 45 58"/>
      <path class="lip" d="M60 60 C54 62 50 58 45 58 C${43 - o} 64 ${36 - o} 72 ${40 - o} 80 C${43 - o} 86 ${54 - o / 2} 86 60 80 Z"/>
      <path class="lip" d="M60 ${L + 5} C${56 + bx} ${L - 2} ${46 - o + bx} ${L - 2} ${42 - o + bx} ${L + 5} C${39 - o + bx} ${L + 13} ${44 - o / 2 + bx / 2} ${L + 20} 51 ${L + 22} L62 ${L + 22} Z"/>
      <path d="M51 ${L + 22} C43 ${L + 30} 42 ${L + 42} 50 ${L + 52} C60 ${L + 64} 84 ${L + 68} 112 ${L + 70}"/>
      <path class="tongue" d="${tongue}"/>
      <path class="tooth" d="M61 66 L71 66 L69 86 L64 86 Z"/><path class="tooth" d="M${64 + bx / 3} ${L + 3 + bx / 2} L${69 + bx / 3} ${L + 3 + bx / 2} L72 ${L + 22} L63 ${L + 22} Z"/>
      ${m.rise ? '<path class="mark" d="M104 78 C104 72 104 68 104 60 M99 65 L104 59 L109 65"/>' : ""}
      <path class="mark" d="M${nx} ${ny} L190 30 H196"/><circle class="dot" cx="${nx}" cy="${ny}" r="3.200"/>
      <foreignObject x="200" y="12" width="100" height="96"><p xmlns="http://www.w3.org/1999/xhtml" class="art-note">${m.note}</p></foreignObject>
      ${lips(m.front, m.see)}<foreignObject x="196" y="164" width="100" height="22"><p xmlns="http://www.w3.org/1999/xhtml" class="art-note small">dari depan</p></foreignObject></svg>`;
  }

  // ---------- Orang dan benda ----------
  const put = (x, y, s, body, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${body}</g>`;
  /** Kepala, rambut, dan badan. Titik nol di telapak kaki. Tangan dan kaki ditentukan lewat garisnya. */
  function person({ hair = "short", arms = "M-14 -78 L-20 -48 M14 -78 L20 -48", legs = "M-6 -42 L-8 0 M6 -42 L8 0", face = "ok", dress = false, body = "", tilt = 0 }) {
    const hairs = {
      short: '<path class="ink" d="M-13 -104 C-14 -120 14 -120 13 -104 C8 -110 -6 -112 -13 -104 Z"/>',
      long: '<path class="ink" d="M-14 -90 C-18 -122 18 -122 14 -90 L10 -92 C12 -106 6 -110 0 -110 C-8 -110 -12 -104 -10 -92 Z"/>',
      bun: '<circle class="ink" cx="0" cy="-119" r="6"/><path class="ink" d="M-13 -103 C-14 -118 14 -118 13 -103 C8 -110 -8 -110 -13 -103 Z"/>',
      hijab: '<path class="wash" d="M0 -118 C-18 -118 -17 -96 -19 -80 C-8 -72 8 -72 19 -80 C17 -96 18 -118 0 -118 Z"/><ellipse class="paper" cx="0" cy="-101" rx="8.500" ry="10"/>',
      cap: '<path class="ink" d="M-14 -105 C-13 -120 13 -120 13 -106 L22 -104 L13 -102 L-14 -103 Z"/>',
      old: '<path d="M-13 -102 C-15 -112 -10 -116 -7 -115 M13 -102 C15 -112 10 -116 7 -115"/>'
    };
    const mouths = { ok: "M-3.500 -95 C-1.500 -93 1.500 -93 3.500 -95", flat: "M-3 -94.500 H3", sad: "M-3.500 -93 C-1.500 -95.500 1.500 -95.500 3.500 -93", oh: "M-1.500 -94.500 a1.700 1.700 0 1 0 3.200 0 a1.700 1.700 0 1 0 -3.200 0" };
    const eyes = face === "sleep" ? '<path d="M-6 -101 h4 M2 -101 h4"/>' : '<circle class="ink" cx="-4" cy="-101.500" r="1.100"/><circle class="ink" cx="4" cy="-101.500" r="1.100"/>';
    return `<g transform="rotate(${tilt} 0 -60)"><path d="${legs}"/><path class="cloth" d="${dress ? "M-10 -86 C-14 -84 -15 -78 -15 -70 L-20 -30 H20 L15 -70 C15 -78 14 -84 10 -86 Z" : "M-10 -86 C-14 -84 -15 -78 -15 -72 L-13 -40 H13 L15 -72 C15 -78 14 -84 10 -86 Z"}"/>
      <path d="${arms}"/><circle class="paper" cx="0" cy="-101" r="13"/>${hairs[hair]}${eyes}<path d="${mouths[face === "sleep" ? "flat" : face]}"/>${body}</g>`;
  }
  const tree = '<path d="M-4 0 C-3 -20 -4 -34 -2 -46 M4 0 C4 -20 3 -34 2 -46"/><path class="wash" d="M0 -120 C-26 -122 -38 -100 -30 -84 C-42 -70 -30 -48 -12 -50 C-4 -42 8 -42 14 -50 C34 -48 42 -70 30 -84 C38 -102 24 -122 0 -120 Z"/>';
  const cat = '<path class="wash" d="M-18 0 C-22 -14 -10 -20 2 -18 C4 -26 10 -28 12 -24 C15 -27 20 -25 19 -18 C24 -12 20 -6 14 -5 L14 0 Z"/><path d="M-18 -2 C-30 -4 -30 -16 -24 -18"/><circle class="ink" cx="14" cy="-15" r="1"/>';
  const cloud = '<path d="M-30 0 C-42 -2 -40 -18 -26 -16 C-24 -30 0 -30 4 -18 C16 -24 28 -12 20 -2 C16 2 -24 2 -30 0 Z"/>';
  const table = (w, h) => `<path class="cloth" d="M0 0 H${w} V7 H0 Z"/><path d="M10 7 V${h} M${w - 10} 7 V${h}"/>`;
  const clock = (h, m, r = 16) => { const p = (deg, l) => `L${(Math.sin((deg * Math.PI) / 180) * l).toFixed(1)} ${(-Math.cos((deg * Math.PI) / 180) * l).toFixed(1)}`; return `<circle class="paper" r="${r}"/><path d="M0 0 ${p(h * 30 + m / 2, r * 0.5)} M0 0 ${p(m * 6, r * 0.75)}"/>`; };
  const rain = (x0, x1, y0, y1, n, skip = () => false) => { let d = "", s = 11; const r = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648; for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0); if (!skip(x, y)) d += `M${x.toFixed(0)} ${y.toFixed(0)} l-4 13 `; } return `<path class="soft" d="${d}"/>`; };

  // ---------- Enam gambar ----------
  const SCENE = {
    dapur: () => `<path class="soft" d="M0 232 H560"/>
      <path class="cloth" d="M24 150 H164 V232 H24 Z"/><path d="M24 160 H164 M94 160 V232"/><circle cx="44" cy="178" r="4"/><circle cx="62" cy="178" r="4"/>
      <path class="paper" d="M36 192 H82 V222 H36 Z"/>
      <path class="ink" d="M36 148 H86 L82 140 H40 Z"/><path d="M36 144 L12 138"/><path class="soft" d="M50 134 C44 126 56 122 50 112 M64 134 C58 126 70 122 64 112"/>
      <path class="cloth" d="M20 40 H140 V84 H20 Z"/><path d="M80 40 V84 M72 62 V70 M88 62 V70"/>
      ${put(118, 232, 1.05, person({ hair: "bun", dress: true, arms: "M-14 -78 L-30 -66 L-40 -72 M14 -78 L22 -56 L10 -48" }))}
      <g transform="translate(286 54)">${clock(6, 30, 20)}</g>
      <path class="paper" d="M378 34 H470 V104 H378 Z"/><path d="M424 34 V104 M378 69 H470"/><path class="soft" d="M392 60 a10 10 0 0 1 20 0"/>
      ${put(292, 232, 1.05, person({ hair: "short", legs: "M-6 -42 L22 -40 L22 0 M6 -42 L32 -38 L32 0", arms: "M-14 -78 L-2 -58 L14 -66 M14 -78 L26 -60 L34 -68" }))}
      <path d="M272 192 H314 M276 192 V232 M272 192 V138"/>
      <path class="paper" d="M296 142 L330 136 L332 172 L298 178 Z"/><path class="soft" d="M302 150 l22 -4 M302 158 l22 -4 M302 166 l14 -2.500"/>
      <g transform="translate(322 178)">${table(168, 54)}</g>
      <path class="paper" d="M352 178 h22 l-4 -7 h-14 Z M396 170 c0 10 24 10 24 0 Z"/><path d="M438 178 v-14 h12 v14 M450 167 c7 0 7 8 0 8"/><path class="soft" d="M441 160 c-3 -5 3 -6 0 -11 M447 160 c-3 -5 3 -6 0 -11"/>
      ${put(500, 232, 0.92, person({ hair: "short", legs: "M-6 -42 L-26 -40 L-26 0 M6 -42 L-18 -38 L-18 0", arms: "M-14 -78 L-34 -62 L-26 -88 M14 -78 L2 -58 L-22 -60", body: '<path d="M0 -84 L-3 -72 L0 -62 L3 -72 Z" class="ink"/>' }))}
      <path d="M482 194 H524 M520 194 V232 M524 194 V140"/>
      ${put(398, 232, 0.95, cat)}`,

    taman: () => `<path class="soft" d="M0 206 C120 196 220 210 330 202 C420 196 500 204 560 200 M0 236 H560"/>
      <circle class="paper" cx="58" cy="44" r="17"/><path d="M58 16 v-8 M58 72 v8 M30 44 h-8 M86 44 h8 M38 24 l-6 -6 M78 24 l6 -6 M38 64 l-6 6 M78 64 l6 6"/>
      ${put(196, 56, 0.9, cloud)}${put(410, 44, 0.75, cloud)}
      ${put(168, 212, 1.15, tree)}
      <path d="M30 196 H132 M30 180 H132 M30 168 H132 M40 168 V232 M122 168 V232"/>
      ${put(80, 232, 1, person({ hair: "hijab", dress: true, legs: "M-6 -36 L-8 0 M6 -36 L4 0", arms: "M-14 -78 L-12 -56 L-2 -58 M14 -78 L14 -56 L4 -58", body: '<path class="paper" d="M-14 -66 L0 -60 L14 -66 V-50 L0 -44 L-14 -50 Z"/><path d="M0 -60 V-44"/>' }))}
      ${put(236, 232, 0.86, person({ hair: "cap", arms: "M-14 -78 L-24 -56 M14 -78 L26 -98", legs: "M-6 -42 L-16 0 M6 -42 L14 0" }))}
      <path class="soft" d="M259 148 C272 110 284 86 300 62"/><path class="cloth" d="M300 62 L292 32 L316 20 L324 46 Z"/><path d="M300 62 L316 20 M292 32 L324 46"/><path d="M300 62 c-6 8 6 10 0 18 c-6 8 6 10 0 16"/>
      ${put(336, 232, 0.96, person({ hair: "long", arms: "M-14 -78 L-26 -60 M14 -78 L26 -96 L32 -108", legs: "M-6 -42 L-16 0 M6 -42 L16 -20 L12 0" }))}
      <ellipse class="paper" cx="370" cy="119" rx="7" ry="10" transform="rotate(25 370 119)"/>
      ${put(428, 232, 0.96, person({ hair: "short", arms: "M-14 -78 L-28 -92 L-34 -102 M14 -78 L24 -60", legs: "M-6 -42 L-14 -20 L-10 0 M6 -42 L16 0" }))}
      <ellipse class="paper" cx="392" cy="124" rx="7" ry="10" transform="rotate(-25 392 124)"/>
      <path class="ink" d="M384 92 l4 -8 l5 7 Z"/><path class="soft" d="M372 104 C376 96 380 92 384 90"/>
      <g transform="translate(-12 0)"><path class="cloth" d="M466 170 H532 V212 H466 Z"/><circle class="paper" cx="482" cy="220" r="11"/><circle class="paper" cx="518" cy="220" r="11"/><path d="M499 170 V108 M462 112 C474 88 524 88 536 112 Z"/><path class="ink" d="M486 190 l5 12 l5 -12 Z"/><circle cx="491" cy="186" r="5"/><path class="soft" d="M506 184 h16 M506 192 h12"/>
      ${put(544, 232, 0.88, person({ hair: "cap", arms: "M-14 -78 L-26 -62 M14 -78 L16 -50" }), true)}</g>`,

    pasar: () => `<path class="soft" d="M0 232 H560"/>
      <path class="cloth" d="M30 40 H330 L346 74 H14 Z"/><path d="M30 40 L14 74 M80 40 L70 74 M130 40 L125 74 M180 40 L180 74 M230 40 L235 74 M280 40 L290 74 M330 40 L346 74"/><path d="M24 74 V232 M336 74 V232"/>
      <path class="soft" d="M360 74 H560 M376 74 L360 100 H560"/>
      ${put(112, 214, 1.05, person({ hair: "hijab", arms: "M-14 -78 L-28 -58 M14 -78 L32 -64 L44 -66", legs: "" }))}
      <path class="cloth" d="M36 170 H322 V232 H36 Z"/><path d="M36 182 H322"/>
      <g class="paper"><circle cx="58" cy="162" r="8"/><circle cx="74" cy="162" r="8"/><circle cx="66" cy="150" r="8"/><circle cx="90" cy="162" r="8"/></g>
      <path class="paper" d="M174 168 l22 -5 l-22 -6 Z M174 158 l22 -5 l-22 -6 Z"/><path d="M174 163 l-8 -5 M174 163 l-8 2 M174 152 l-8 -5 M174 152 l-8 2"/>
      <path class="paper" d="M218 160 c4 12 26 12 34 -4 c-6 6 -20 8 -28 -2 Z M222 148 c4 12 26 12 34 -4 c-6 6 -20 8 -28 -2 Z"/>
      <path class="wash" d="M276 168 c-10 -14 4 -24 16 -22 c14 -4 24 12 14 22 Z"/><path d="M291 168 v-16 M284 158 l7 6 l8 -8"/>
      <g transform="translate(150 98)"><path d="M0 -24 V-6 M-20 -6 H20 M-20 -6 l-7 14 h14 Z M20 -6 l-7 14 h14 Z"/></g>
      ${put(368, 232, 1.02, person({ hair: "long", dress: true, arms: "M-14 -78 L-34 -72 L-52 -66 M14 -78 L22 -56 L16 -44" }))}
      <path class="cloth" d="M368 188 h34 l-5 24 h-24 Z"/><path d="M372 188 c2 -18 24 -18 26 0"/>
      <path class="wash" d="M484 132 C480 112 498 102 520 104 C544 102 556 114 550 132 C544 146 494 148 484 132 Z"/><path d="M549 112 l9 -7 M551 117 l9 -1"/><path class="soft" d="M504 118 h28 M508 127 h20"/>
      ${put(478, 232, 1.06, person({ hair: "short", face: "flat", arms: "M-14 -78 L-26 -58 L-22 -40 M14 -78 L30 -76 L36 -92", legs: "M-6 -42 L-18 -20 L-20 0 M6 -42 L16 0" }))}`,

    kelas: () => `<path class="soft" d="M0 232 H560"/>
      <path class="paper" d="M104 34 H300 V116 H104 Z"/><path d="M96 122 H308"/><path class="soft" d="M122 56 h70 M122 72 h110 M122 88 h54"/><path d="M236 98 l20 -34 l20 34 Z"/>
      <path class="paper" d="M356 26 H476 V110 H356 Z"/><path d="M416 26 V110 M356 68 H476"/>${rain(362, 474, 30, 94, 26)}<path class="soft" d="M366 44 c6 -10 22 -10 26 0"/>
      ${put(66, 232, 1.14, person({ hair: "bun", dress: true, arms: "M-14 -78 L-22 -52 M14 -78 L34 -92 L52 -106" }))}<path d="M124 112 L150 88"/>
      <g transform="translate(178 182)">${table(84, 50)}</g><path class="paper" d="M196 182 l6 -8 h24 l-2 8 Z"/>
      ${put(222, 220, 0.92, person({ hair: "hijab", arms: "M-14 -78 L-20 -56 L-6 -46 M14 -78 L24 -104 L24 -124", legs: "" }))}<path class="cloth" d="M178 182 H262 V189 H178 Z"/>
      <g transform="translate(302 182)">${table(84, 50)}</g>
      ${put(346, 220, 0.92, person({ hair: "short", arms: "M-14 -78 L-22 -56 L-8 -44 M14 -78 L22 -58 L10 -46", legs: "", tilt: 4 }))}<path class="cloth" d="M302 182 H386 V189 H302 Z"/><path class="paper" d="M330 181 l4 -9 h26 l-3 9 Z"/><path d="M352 176 l9 -14"/>
      <g transform="translate(436 182)">${table(92, 50)}</g>
      <g transform="translate(486 176) rotate(-78) scale(.92)"><circle class="paper" cx="0" cy="-20" r="13"/><path class="ink" d="M-13 -23 C-14 -39 14 -39 13 -23 C8 -29 -6 -31 -13 -23 Z"/><path d="M-6 -20 h4 M2 -20 h4 M-2 -13 h4"/></g>
      <path class="cloth" d="M494 182 C494 160 512 156 524 168 L532 214 H500 Z"/><path d="M500 178 C480 186 462 184 448 178"/><path class="cloth" d="M436 182 H528 V189 H436 Z"/>
      <path d="M440 152 h9 l-9 9 h9 M426 134 h11 l-11 11 h11"/>`,

    halte: () => `<path class="soft" d="M0 232 H560"/>
      ${put(120, 48, 1.4, cloud)}${put(446, 52, 1.6, cloud)}${put(290, 42, 1.2, cloud)}
      ${rain(8, 552, 56, 206, 120, (x, y) => x > 206 && x < 400 && y > 92 || x > 118 && x < 202 && y > 80 || x < 116 && y > 118)}
      <path class="cloth" d="M200 88 H404 L396 100 H208 Z"/><path d="M216 100 V232 M388 100 V232"/><path d="M286 196 H378 M294 196 V232 M370 196 V232 M286 178 H378"/>
      <path class="paper" d="M226 112 h34 v26 h-34 Z"/><path d="M243 138 V232"/><path d="M233 128 v-7 h20 v7 Z M237 131 v2 M249 131 v2"/>
      ${put(332, 232, 1, person({ hair: "old", legs: "M-6 -38 L-18 -36 L-18 0 M6 -38 L-8 -34 L-8 0", arms: "M-14 -78 L-22 -56 L-32 -50 M14 -78 L10 -56 L-14 -52", body: '<path d="M-34 -54 L-38 0"/>' }))}
      ${put(160, 232, 1.02, person({ hair: "long", dress: true, arms: "M-14 -78 L-20 -52 M14 -78 L8 -96 L12 -112" }))}
      <path d="M172 146 V88"/><path class="wash" d="M124 100 C128 66 216 66 220 100 C212 92 200 92 196 100 C190 92 178 92 172 100 C166 92 154 92 148 100 C142 92 132 92 124 100 Z"/>
      <path class="cloth" d="M-14 138 H84 C98 138 104 156 106 182 V212 H-14 Z"/><path class="paper" d="M-14 152 H18 V178 H-14 Z M26 152 H56 V178 H26 Z M64 152 H86 L94 178 H64 Z"/><circle class="paper" cx="74" cy="214" r="13"/><circle class="paper" cx="10" cy="214" r="13"/><path d="M106 198 h8"/>
      ${put(478, 232, 1.04, person({ hair: "short", face: "oh", tilt: -10, arms: "M-14 -78 L-22 -98 L-6 -122 M14 -78 L24 -96 L10 -122", legs: "M-6 -42 L-26 -28 L-34 -6 M6 -42 L18 -20 L38 -16" }))}
      <path class="ink" d="M440 98 h40 v20 h-40 Z"/><path d="M452 98 v-6 h16 v6"/>
      <path class="soft" d="M500 178 h22 M506 192 h22 M504 206 h18"/><path d="M418 238 c10 -5 40 -5 52 0 M440 230 l-6 -7 M456 230 l5 -8"/>`,

    bandara: () => `<path class="soft" d="M0 232 H560"/>
      <path class="paper" d="M20 30 H232 V142 H20 Z"/><path d="M92 30 V142 M162 30 V142"/><path class="soft" d="M20 124 H232"/>
      <path class="cloth" d="M48 104 C40 92 52 86 66 88 L168 86 C188 86 200 96 206 104 C188 112 80 112 48 104 Z"/><path d="M58 88 L46 62 H60 L80 87 M120 104 L96 128 H112 L148 105"/><path class="soft" d="M88 96 h4 M102 96 h4 M116 96 h4 M130 96 h4 M144 96 h4 M158 96 h4"/>
      <path class="ink" d="M266 28 H470 V92 H266 Z"/><path d="M300 28 V14 M436 28 V14"/>
      <text class="board" x="280" y="53">FLIGHT  GA 412</text><text class="board" x="280" y="77">DELAYED</text>
      <path class="cloth" d="M452 158 H552 V232 H452 Z"/><path d="M446 158 H558 M452 176 H552"/>
      ${put(512, 214, 1, person({ hair: "bun", arms: "M-14 -78 L-24 -58 L-12 -54 M14 -78 L22 -58", legs: "" }))}<path class="cloth" d="M446 156 H558 V164 H446 Z"/>
      ${put(400, 232, 1.06, person({ hair: "short", face: "sad", arms: "M-14 -78 L-26 -66 L-10 -60 M14 -78 L20 -48", legs: "M-6 -42 L-8 0 M6 -42 L8 0" }))}<circle class="paper" cx="386" cy="169" r="4.500"/><path d="M386 169 v-3 M386 169 h2"/>
      <path class="cloth" d="M418 196 h22 v32 h-22 Z"/><path d="M424 196 v-16 h10 v16 M422 232 v-4 M436 232 v-4"/>
      ${put(330, 232, 1, person({ hair: "long", face: "flat", arms: "M-14 -78 L-20 -50 M14 -78 L4 -60 L14 -70", body: '<path class="ink" d="M11 -80 h7 v12 h-7 Z"/>' }))}
      <path class="cloth" d="M160 196 h62 v32 h-62 Z"/><path d="M182 196 v-6 h18 v6 M168 232 v-4 M214 232 v-4 M160 206 h62"/>
      ${put(191, 226, 0.78, person({ hair: "long", face: "sad", dress: true, legs: "M-6 -36 L-10 -22 L-10 2 M6 -36 L8 -22 L8 2", arms: "M-14 -78 L-14 -58 L0 -56 M14 -78 L18 -58 L6 -54", body: '<circle class="wash" cx="4" cy="-64" r="6"/><circle class="wash" cx="4" cy="-53" r="7"/><circle class="wash" cx="0" cy="-70" r="2.500"/><circle class="wash" cx="8" cy="-70" r="2.500"/>' }))}`
  };
  const LABEL = { dapur: "Satu keluarga di dapur pada pagi hari", taman: "Orang-orang di taman pada hari yang cerah", pasar: "Penjual dan pembeli di pasar", kelas: "Guru dan tiga siswa di kelas, di luar hujan", halte: "Orang-orang menunggu bus saat hujan", bandara: "Orang-orang menunggu di bandara, penerbangannya ditunda" };
  const scene = (id) => (SCENE[id] ? `<svg class="art scene" viewBox="0 0 560 246" role="img" aria-label="${LABEL[id]}">${SCENE[id]()}</svg>` : "");

  return { mouth, scene, MOUTHS: Object.keys(MOUTH), SCENES: Object.keys(SCENE) };
})();
if (typeof module !== "undefined") module.exports = SpeakArt;
