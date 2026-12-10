/* Kolkretsloppet – spel. Kolets kretslopp, kemi åk 7–9 (KE.7-9.1.5). */
(function () {
  "use strict";
  var D = window.KOL;
  var S = { niva: 1, idx: 0, stjarnor: 0, fel: 0, svarad: false, ljud: true };

  var $ = function (id) { return document.getElementById(id); };
  var hudniva = $("hudniva"), hudupg = $("hudupg"), hudstjarnor = $("hudstjarnor");
  var fragrad = $("fragrad"), scen = $("scen"), svar = $("svar"), forklaring = $("forklaring");
  var ljudknapp = $("ljudknapp");

  function prata(t) { if (S.ljud && typeof window.__rost === "function") window.__rost(t); }
  function tyst() { if (typeof window.__rostStopp === "function") window.__rostStopp(); }

  function items() { return D.UPPGIFTER.filter(function (u) { return u.niva === S.niva; }); }
  function nu() { return items()[S.idx]; }

  /* ---------- ritningar ---------- */
  var P = "#f7f2e6", K = "#2f3436", G = "#3f7a4a", L = "#cfe2c9", S1 = "#e8b53a";

  function atomSvg() {
    var s = '<svg viewBox="0 0 400 300" aria-hidden="true">';
    s += '<circle cx="200" cy="150" r="34" fill="' + K + '"/>';
    s += '<text x="200" y="158" text-anchor="middle" font-size="26" font-weight="700" fill="' + P + '">C</text>';
    var pos = [[200, 60], [200, 240], [110, 150], [290, 150]];
    pos.forEach(function (p) {
      s += '<line x1="200" y1="150" x2="' + p[0] + '" y2="' + p[1] + '" stroke="' + G + '" stroke-width="7"/>';
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="15" fill="' + P + '" stroke="' + G + '" stroke-width="5"/>';
    });
    s += '<text x="200" y="292" text-anchor="middle" font-size="20" fill="' + K + '">fyra bindningar</text>';
    return s + '</svg>';
  }

  function diamantSvg() {
    var s = '<svg viewBox="0 0 400 300" aria-hidden="true">';
    var pts = [[120, 90], [200, 50], [280, 90], [160, 150], [240, 150], [200, 210], [120, 170], [280, 170]];
    var lin = [[0, 1], [1, 2], [0, 3], [1, 3], [1, 4], [2, 4], [3, 5], [4, 5], [3, 6], [4, 7], [6, 5], [7, 5]];
    lin.forEach(function (l) {
      s += '<line x1="' + pts[l[0]][0] + '" y1="' + pts[l[0]][1] + '" x2="' + pts[l[1]][0] + '" y2="' + pts[l[1]][1] + '" stroke="' + G + '" stroke-width="5"/>';
    });
    pts.forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="12" fill="' + K + '"/>'; });
    s += '<text x="200" y="266" text-anchor="middle" font-size="20" fill="' + K + '">diamant – hårt bygge</text>';
    s += '<text x="200" y="290" text-anchor="middle" font-size="17" fill="' + K + '">grafit – lager som glider</text>';
    for (var i = 0; i < 3; i++) {
      s += '<rect x="' + (40 + i * 2) + '" y="' + (250 + i * 0) + '" width="0" height="0"/>';
    }
    return s + '</svg>';
  }

  function grafitSvg() {
    var s = '<svg viewBox="0 0 400 300" aria-hidden="true">';
    for (var r = 0; r < 3; r++) {
      var y = 80 + r * 55;
      s += '<rect x="70" y="' + y + '" width="260" height="30" rx="6" fill="' + L + '" stroke="' + G + '" stroke-width="3"/>';
      for (var i = 0; i < 5; i++) s += '<circle cx="' + (100 + i * 50) + '" cy="' + (y + 15) + '" r="9" fill="' + K + '"/>';
    }
    s += '<text x="200" y="266" text-anchor="middle" font-size="20" fill="' + K + '">lager av kol som glider</text>';
    return s + '</svg>';
  }

  function eldSvg() {
    var s = '<svg viewBox="0 0 400 300" aria-hidden="true">';
    s += '<rect x="60" y="210" width="280" height="26" rx="8" fill="' + L + '" stroke="' + G + '" stroke-width="3"/>';
    s += '<path d="M200 200 C160 170 175 130 200 95 C225 130 240 170 200 200 Z" fill="' + S1 + '" stroke="#c98f1c" stroke-width="4"/>';
    s += '<circle cx="120" cy="90" r="16" fill="' + K + '"/><circle cx="152" cy="72" r="16" fill="' + K + '"/>';
    s += '<circle cx="250" cy="70" r="16" fill="' + K + '"/><circle cx="282" cy="92" r="16" fill="' + K + '"/>';
    s += '<text x="200" y="272" text-anchor="middle" font-size="20" fill="' + K + '">kol + syre → koldioxid</text>';
    return s + '</svg>';
  }

  function cellSvg() {
    var s = '<svg viewBox="0 0 400 300" aria-hidden="true">';
    s += '<ellipse cx="200" cy="150" rx="130" ry="100" fill="' + L + '" stroke="' + G + '" stroke-width="6"/>';
    s += '<circle cx="200" cy="140" r="42" fill="' + P + '" stroke="' + G + '" stroke-width="4"/>';
    s += '<text x="200" y="148" text-anchor="middle" font-size="22" font-weight="700" fill="' + K + '">cell</text>';
    var mol = [[110, 95], [290, 105], [120, 200], [285, 195], [200, 235]];
    mol.forEach(function (p, i) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="14" fill="' + (i % 2 ? S1 : K) + '"/>';
    });
    s += '<text x="200" y="288" text-anchor="middle" font-size="20" fill="' + K + '">kol i maten – kolhydrater, fetter, proteiner</text>';
    return s + '</svg>';
  }

  var NODPOS = {
    luft: [200, 42], växt: [330, 95], djur: [330, 195],
    mark: [200, 248], hav: [70, 195], människa: [70, 95]
  };
  var ORDNING = ["luft", "växt", "djur", "mark", "hav", "människa"];

  function cykelSvg(aktiv) {
    var s = '<svg viewBox="0 0 400 300" aria-hidden="true">';
    // ring av pilar mellan noderna
    for (var i = 0; i < ORDNING.length; i++) {
      var a = NODPOS[ORDNING[i]], b = NODPOS[ORDNING[(i + 1) % ORDNING.length]];
      var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      s += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="' + L + '" stroke-width="8" stroke-linecap="round"/>';
      s += '<circle cx="' + mx + '" cy="' + my + '" r="5" fill="' + G + '"/>';
    }
    ORDNING.forEach(function (k) {
      var p = NODPOS[k], on = k === aktiv;
      if (on) s += '<circle class="nod-puls" cx="' + p[0] + '" cy="' + p[1] + '" r="34" fill="' + S1 + '" opacity="0.35"/>';
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="24" fill="' + (on ? G : P) + '" stroke="' + G + '" stroke-width="4"/>';
      if (on) s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8" fill="' + S1 + '"/>';
      s += '<text x="' + p[0] + '" y="' + (p[1] + 4) + '" text-anchor="middle" font-size="16" font-weight="700" fill="' + (on ? P : K) + '">' + (on ? "" : "C") + '</text>';
      s += '<text x="' + p[0] + '" y="' + (p[1] + (p[1] < 150 ? -32 : 44)) + '" text-anchor="middle" font-size="17" fill="' + K + '">' + D.NODER[k] + '</text>';
    });
    return s + '</svg>';
  }

  function rita(u) {
    if (u.ritning === "cykel") scen.innerHTML = cykelSvg(u.nod);
    else if (u.ritning === "diamant") scen.innerHTML = diamantSvg();
    else if (u.ritning === "grafit") scen.innerHTML = grafitSvg();
    else if (u.ritning === "eld") scen.innerHTML = eldSvg();
    else if (u.ritning === "cell") scen.innerHTML = cellSvg();
    else scen.innerHTML = atomSvg();
  }

  /* ---------- spel ---------- */
  function visa() {
    var u = nu();
    S.fel = 0; S.svarad = false;
    hudniva.textContent = "Nivå " + S.niva;
    hudupg.textContent = (S.idx + 1) + "/" + items().length;
    hudstjarnor.textContent = S.stjarnor + " ★";
    fragrad.textContent = u.fraga;
    forklaring.hidden = true; forklaring.textContent = "";
    $("nastarad").hidden = true;
    svar.innerHTML = "";
    rita(u);
    u.alt.forEach(function (a, i) {
      var b = document.createElement("button");
      b.className = "kort"; b.dataset.i = i; b.textContent = a;
      b.addEventListener("click", function () { svara(i); });
      svar.appendChild(b);
    });
    setTimeout(function () { prata(u.fraga); }, 600);
  }

  function markera(i, klass) {
    var b = svar.querySelector('[data-i="' + i + '"]');
    if (b) b.classList.add(klass);
  }

  function svara(i) {
    var u = nu();
    if (S.svarad) return;
    if (i === u.r) {
      S.svarad = true;
      if (S.fel === 0) S.stjarnor++;
      hudstjarnor.textContent = S.stjarnor + " ★";
      markera(i, "ratt");
      forklaring.textContent = u.forklaring; forklaring.hidden = false;
      prata(D.RATT + " " + u.forklaring);
      visaNasta();
    } else {
      S.fel++;
      markera(i, "fel");
      if (S.fel === 1) prata(D.FEL1);
      else { markera(u.r, "puls"); prata(D.FEL2); }
    }
  }

  /* Nästa: rösten får läsa klart förklaringen tills barnet trycker. Ingen klocka går vidare. */
  function visaNasta() {
    $("nastarad").hidden = false;
    $("nasta").scrollIntoView({ block: "nearest" });
  }

  function nasta() {
    if (!S.svarad) return;
    S.svarad = false;
    if (S.timer) { clearTimeout(S.timer); S.timer = null; }
    tyst();
    S.idx++;
    if (S.idx >= items().length) { nivaKlar(); return; }
    visa();
  }

  function nivaKlar() {
    $("spela").hidden = true;
    $("niva-titel").textContent = S.niva < 3 ? "Nivån är klar!" : "Alla nivåer är klara!";
    $("niva-stjarnor").textContent = "5 uppgifter gjorda · " + S.stjarnor + " stjärnor";
    $("nivaklar").hidden = false;
    prata(D.NIVA_KLAR);
    var knapp = $("niva-vidare");
    knapp.textContent = S.niva < 3 ? "Nästa nivå" : "Se resultat";
    knapp.onclick = function () {
      $("nivaklar").hidden = true;
      if (S.niva < 3) { S.niva++; S.idx = 0; $("spela").hidden = false; visa(); prata(D.NIVAER[S.niva - 1].intro); }
      else slut();
    };
  }

  function slut() {
    $("slutskarm").hidden = false;
    $("slut-stjarnor").textContent = "★ " + S.stjarnor + " av 15";
    prata(D.ALLA_KLARA + " " + D.SLUT_RAD);
    if (window.skolappar && window.skolappar.event) window.skolappar.event("round_done", Math.round(S.stjarnor / 15 * 100));
  }

  function starta() {
    var ljud = S.ljud;
    S = { niva: 1, idx: 0, stjarnor: 0, fel: 0, svarad: false, ljud: ljud };
    $("startskarm").hidden = true; $("nivaklar").hidden = true; $("slutskarm").hidden = true;
    $("spela").hidden = false;
    if (window.skolappar && window.skolappar.event) window.skolappar.event("round_start");
    visa();
    prata(D.NIVAER[0].intro);
  }

  document.querySelector("#startskarm .play").addEventListener("click", starta);
  $("spela-igen").addEventListener("click", function () { $("slutskarm").hidden = true; starta(); });
  $("nasta").addEventListener("click", nasta);

  ljudknapp.addEventListener("click", function () {
    S.ljud = !S.ljud;
    ljudknapp.textContent = S.ljud ? "🔊" : "🔇";
    ljudknapp.setAttribute("aria-label", S.ljud ? "Stäng av ljud" : "Sätt på ljud");
    if (!S.ljud) tyst();
    if (window.skolappar && window.skolappar.event && !S.ljud) window.skolappar.event("sound_off");
  });

  window.__spel = { get S() { return S; }, starta: starta, visa: visa, svara: svara, nasta: nasta, items: items, nu: nu };
})();
