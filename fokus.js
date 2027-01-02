/* Latihan personal hanya memakai bank harian. Simulasi dan paket cadangan
   tidak dimuat oleh pemilih soal. Semua perhitungan dapat diuji di Node. */
const Fokus = (() => {
  "use strict";
  const node = typeof module !== "undefined";
  const L = node ? require("./learn-core.js") : LearnCore;
  const patterns = (node ? require("./jalur.js") : JALUR).polaHarian;
  const items = L.BANK.struct.groups.filter(g => !g.from).map(g => {
    const q = g.qs[0], topic = L.topicOf(q.type);
    const text = q.q.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    // Beban membaca relatif dalam satu materi, bukan skala kesulitan resmi.
    const load = text.split(" ").length + 3 * (text.match(/\b(which|who|that|because|although|when|if|while|whose|whereas)\b/g) || []).length;
    return { id:q.id, g, topic, pattern:patterns[q.id] || topic, text, load };
  });
  const byId = new Map(items.map(q => [q.id, q]));
  const byTopic = new Map(L.TOPIC_IDS.map(id => [id,items.filter(x => x.topic === id).sort((a,b) => a.load-b.load)]));
  for (const pool of byTopic.values()) pool.forEach((item,i) => item.band = Math.floor(3*i/pool.length));
  const labels = { yakin:"Yakin", ragu:"Ragu", tebak:"Menebak" };
  const intervals = [2,4,7,14];

  function mark(l,id,ok,confidence,today=L.dayKey(),at=Date.now()) {
    if (!byId.has(id)) return;
    const level = Object.hasOwn(labels,confidence) ? confidence : "";
    const last = l.yakin[id];
    const first = last?.first ?? (id in l.ans ? null : {level,ok:!!ok,at});
    l.yakin[id] = {at, day:today, level, ok:!!ok, first};
  }
  // Hanya jawaban pertama masuk diagnosis. Pengulangan berguna untuk belajar
  // tetapi tidak menambah penyebut atau menimpa kesalahan pertama.
  function diagnosis(l) {
    return L.TOPIC_IDS.map(id => {
      const first = byTopic.get(id).filter(x => x.id in l.awal).sort((a,b) =>
        (l.yakin[a.id]?.first?.at || 0) - (l.yakin[b.id]?.first?.at || 0) || (l.urut[a.id] || 0) - (l.urut[b.id] || 0));
      const recent = first.slice(-20);
      const right = xs => xs.filter(x => !!l.awal[x.id]).length;
      const of = recent.length, ok = right(recent), rate = of >= 5 ? ok/of : null;
      const sureMiss = recent.filter(x => !l.awal[x.id] && l.yakin[x.id]?.first?.level === "yakin").length;
      const guess = recent.filter(x => !!l.awal[x.id] && ["ragu","tebak"].includes(l.yakin[x.id]?.first?.level)).length;
      const pass = of >= 10 && right(recent.slice(-10)) >= 8;
      const band = pass ? (of >= 20 && right(recent.slice(0,10)) >= 8 ? 2 : 1) : 0;
      return {id,of,ok,rate,sureMiss,guess,band};
    });
  }
  const priority = x => x.rate === null ? 1 + x.of/100 : x.rate - Math.min(x.sureMiss,3)*.05;
  // Jeda dihitung per pola, sehingga “ulang” memakai kalimat berbeda.
  function schedule(l) {
    const next = new Map();
    const history = items.filter(q => q.id in l.ans).map(q => {
      const last = l.yakin[q.id];
      return {pattern:q.pattern, day:last?.day || l.seen[q.g.id], time:last?.at || l.urut[q.id] || 0,
        uncertain:["ragu","tebak"].includes(last?.level), ok:!!l.ans[q.id]};
    }).filter(x => /^\d{4}-\d\d-\d\d$/.test(x.day)).sort((a,b) => a.day.localeCompare(b.day) || a.time-b.time);
    for (const h of history) {
      const prior = next.get(h.pattern);
      if (!h.ok || h.uncertain) next.set(h.pattern, {step:0, due:L.shift(h.day, intervals[0])});
      else if (prior && h.day >= prior.due) {
        const step = prior.step+1;
        if (step === intervals.length) next.delete(h.pattern);
        else next.set(h.pattern, {step, due:L.shift(h.day,intervals[step])});
      }
    }
    return next;
  }
  function daily(l,day) {
    const ids = [...(l.drill?.date === day ? l.drill.struct || [] : []),
      ...(l.salah?.date === day ? l.salah.ids || [] : []),
      ...(!l.tempat?.at ? l.tempat?.ids?.struct || [] : [])];
    return new Set(ids);
  }
  function plan(l,size=50,day=L.dayKey()) {
    const count = [10,20,50].includes(size) ? size : 50;
    const stats = diagnosis(l).sort((a,b) => priority(a)-priority(b));
    const by = new Map(stats.map(a => [a.id,a]));
    const weak = stats.filter(x => x.rate !== null && x.rate < .85).slice(0,3).map(x => x.id);
    const busy = daily(l,day), next = schedule(l);
    const seen = new Set(items.filter(x => x.id in l.ans || busy.has(x.g.id) || l.terlihat[x.id]).map(x => x.text));
    const pool = items.filter(x => !seen.has(x.text));
    const list = [], take = (x,kind) => {
      if (!x || seen.has(x.text)) return false;
      seen.add(x.text);
      list.push({id:x.id,kind});
      return true;
    };
    const distance = x => Math.abs(x.band - by.get(x.topic).band);
    pool.sort((a,b) => distance(a)-distance(b) || a.load-b.load);
    // Ambil paling banyak satu variasi per pola yang jatuh tempo.
    for (const [pattern] of [...next].filter(([,s]) => s.due<=day).sort((a,b) => a[1].due.localeCompare(b[1].due))) {
      if (list.length >= count/5) break;
      take(pool.find(x => x.pattern===pattern && !seen.has(x.text)), "ulang");
    }
    const round = (topics,limit,kind) => {
      let made = 0;
      while (made<limit) {
        const before = made;
        for (const t of topics) {
          if (made===limit) break;
          if (take(pool.find(x => x.topic === t && !seen.has(x.text)),kind)) made++;
        }
        if (before===made) break;
      }
    };
    round(weak, count*3/5,"fokus");
    round([...stats].sort((a,b) => a.of-b.of).map(x => x.id), count-list.length,"campur");
    // Selipkan penguatan dan campuran di antara pertanyaan yang ditargetkan.
    const mixed = [], queues = ["fokus","ulang","campur"].map(k => list.filter(x => x.kind===k));
    while (mixed.length < list.length) for (const k of [0,1,0,2,0]) if (queues[k].length) mixed.push(queues[k].shift());
    return {list:mixed, size:count, date:day};
  }
  function pending(l) {
    const a = l.fokus;
    if (!Array.isArray(a?.list)) return [];
    const known = new Set(items.filter(x => x.id in l.ans).map(x => x.text));
    return a.list.slice(0,50).filter(x => {
      const q = byId.get(x?.id);
      if (!q || known.has(q.text) || !["ulang","fokus","campur"].includes(x.kind)) return false;
      if (l.terlihat[x.id] && l.terlihat[x.id].session !== a.started) return false;
      known.add(q.text);
      return true;
    });
  }
  function start(l,size=50,day=L.dayKey(),now=Date.now()) {
    if (!pending(l).length) l.fokus = {...plan(l,size,day),started:now};
    return pending(l).map(x => byId.get(x.id).g);
  }
  function overview(l,day=L.dayKey()) {
    const stats = diagnosis(l).sort((a,b) => priority(a)-priority(b));
    const seen = stats.reduce((n,x) => n+x.of,0);
    const due = [...schedule(l).values()].filter(x => x.due <= day).length;
    const todo = pending(l), list = todo.length ? todo : plan(l,50,day).list;
    const counts = ["fokus","ulang","campur"].map(k => list.filter(x => x.kind===k).length);
    const topics = [...new Set(list.filter(x => x.kind==="fokus").map(x => byId.get(x.id).topic))];
    return {stats,seen,due,todo:todo.length,available:list.length,counts,topics};
  }
  function readiness(l) {
    const seen = new Set(), fresh = [];
    for (const r of l.fullLog) {
      if (r.fresh === true && !seen.has(r.n)) fresh.push(r);
      seen.add(r.n);
    }
    const recent = fresh.slice(-3);
    const scores = recent.map(r => L.fullResult(l,r).total);
    const median = scores.length===3 ? [...scores].sort((a,b) => a-b)[1] : null;
    const hit = l.targetITP ? scores.filter(x => x >= l.targetITP).length : 0;
    const details = (recent.at(-1)?.parts || []).map(p => ({
      blank:Number.isInteger(p.blank) && p.blank >= 0 && p.blank <= p.of ? p.blank : null,
      left:Number.isInteger(p.left) && p.left >= 0 && p.left <= 3300 ? p.left : null
    }));
    return {scores, median, hit, details, total:fresh.length};
  }
  return {mark,labels,diagnosis,schedule,plan,pending,start,overview,readiness};
})();
if (typeof module !== "undefined") module.exports = Fokus;
