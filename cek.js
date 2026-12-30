/* Kalau ada berkas yang gagal dimuat (internet putus di tengah jalan), halaman dimuat ulang sekali. Kalau masih gagal, pengunjung diberi tahu. */
(() => {
  "use strict";
  const all = [() => SPEAKFLOW_DATA, () => CAMP_DAYS, () => CoachCore, () => Suara, () => SUARA_ADA, () => Dengar, () => Ears, () => createTalk, () => COURSE, () => STORIES, () => VOCAB, () => VERBS, () => TOEFL, () => READING, () => ITP, () => BACAAN, () => LearnCore, () => createPlayer, () => createCoret, () => createExam, () => createBaca, () => SPEAKING, () => SpeakCore, () => SpeakArt, () => createSpeak, () => createLearn];
  const missing = all.some((f) => { try { return f() === undefined; } catch { return true; } });
  let tried = false;
  try { tried = sessionStorage.getItem("speakflow_ulang") === "1"; if (missing && !tried) sessionStorage.setItem("speakflow_ulang", "1"); else if (!missing) sessionStorage.removeItem("speakflow_ulang"); } catch { tried = true; }
  if (!missing) return;
  if (!tried) { setTimeout(() => location.reload(), 800); return; }
  document.querySelector(".app-shell").innerHTML = '<h1>SpeakFlow belum termuat lengkap</h1><p class="lead">Biasanya karena internetnya terputus. Kemajuanmu tetap aman.</p><div class="acts"><button class="btn btn-primary" id="ulang">Muat ulang</button></div>';
  document.getElementById("ulang").addEventListener("click", () => location.reload());
})();
