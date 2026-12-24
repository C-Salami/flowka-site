/* Flowka - histoire animee : scene vivante en boucle + progression au defilement. Sans dependance. */
(function () {
  var stage = document.getElementById("stage");
  if (!stage) return;
  var steps = Array.prototype.slice.call(document.querySelectorAll(".step"));
  var $ = function (id) { return document.getElementById(id); };
  var clamp = function (v) { return Math.max(0, Math.min(1, v)); };
  var seg = function (t, a, b) { return clamp((t - a) / (b - a)); };
  var NS = "http://www.w3.org/2000/svg";
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Piles de papiers et cartons (dessines une fois, affiches selon l'avancement)
  function make(id, n, draw) {
    var g = $(id);
    for (var i = 0; i < n; i++) { var el = document.createElementNS(NS, "g"); el.innerHTML = draw(i); g.appendChild(el); }
    return g;
  }
  var sheet = function (x, base, w) {
    return function (i) {
      var dx = [0, 2, -1, 1, -2, 0, 1][i % 7];
      return '<rect x="' + (x + dx) + '" y="' + (base - (i + 1) * 4.4) + '" width="' + w + '" height="4.4" rx="1" class="ln fw thin"/>';
    };
  };
  var piles = [
    { g: make("pileA", 26, sheet(266, 380, 60)), n: 26 },
    { g: make("pileB", 22, sheet(480, 380, 62)), n: 22 },
    { g: make("pileC", 4, function (i) {
        var y = 548 - (i + 1) * 34, x = 646 + (i % 2 ? 4 : 0);
        return '<rect x="' + x + '" y="' + y + '" width="80" height="34" rx="2" class="ln fw"/><rect x="' + (x + 26) + '" y="' + (y + 10) + '" width="28" height="12" rx="2" class="ln fa thin"/>';
      }), n: 4 }
  ];
  var MAILS = 6, mail = make("mail", MAILS, function (j) {
    var x = 470 + (j % 2) * 4, y = 364 - j * 5;
    return '<rect x="' + x + '" y="' + y + '" width="34" height="16" rx="2" class="ln fw thin"/><path d="M' + (x + 1) + ' ' + (y + 1) + 'l16 8l16 -8" class="ln thin"/>';
  });
  var show = function (g, n) {
    for (var k = 0; k < g.children.length; k++) g.children[k].style.opacity = k < n ? 1 : 0;
  };

  // Oiseaux : petits vols de 2, 3, 1 puis 4 oiseaux
  var birds = $("birds"), FLOCKS = [2, 3, 1, 4], flock = 0;
  var WING_UP = "M-1 -1C-4 -6 -8 -11 -13 -13C-10 -8 -7 -3 -3 1ZM2 -1C4 -6 7 -10 11 -12C9 -7 6 -3 3 1Z";
  var WING_MID = "M-1 -1C-5 -3 -10 -3 -15 -1C-10 1 -6 1 -2 1ZM2 -1C5 -3 9 -3 13 -1C9 1 6 1 3 1Z";
  var WING_DOWN = "M-1 0C-4 3 -8 7 -12 10C-9 5 -6 2 -3 0ZM2 0C4 3 7 6 10 9C8 5 6 2 3 0Z";
  function spawn() {
    if (document.hidden || !birds) return;
    var n = FLOCKS[flock++ % FLOCKS.length], y0 = 112 + Math.random() * 60, d = 11 + Math.random() * 3;
    for (var k = 0; k < n; k++) {
      var b = document.createElementNS(NS, "g"), s = .8 + Math.random() * .25;
      b.setAttribute("class", "bird");
      b.style.setProperty("--d", (d + Math.random() * .6) + "s");
      b.style.animationDelay = (k * .25) + "s";
      var T = (.42 + Math.random() * .16).toFixed(2), fr = function (d, k) {
        return '<path class="fr" style="--f:' + T + 's;animation-delay:' + (-k * T / 4).toFixed(3) + 's" d="' + d + '"/>';
      };
      b.innerHTML = '<g transform="translate(' + (-k * 20 - Math.random() * 8) + ' ' + (y0 + (k % 2 ? -1 : 1) * Math.ceil(k / 2) * 8) + ') scale(' + s + ')"><g class="bob" style="animation-delay:' + (-Math.random() * 3) + 's">' +
        '<ellipse cx="1" cy="0" rx="5" ry="2" fill="#334155"/><path d="M5 -1l4 -1l-3 2z" fill="#334155"/>' +
        fr(WING_UP, 0) + fr(WING_MID, 1) + fr(WING_DOWN, 2) + fr(WING_MID, 3) + '</g></g>';
      b.addEventListener("animationend", function (e) { if (e.target === this) this.remove(); });
      birds.appendChild(b);
    }
  }
  if (!still) { spawn(); setInterval(spawn, 7000); }

  // Chat : il entre, s'assoit pres de la plante, puis repart
  var cat = $("cat");
  function catCycle() {
    var c = cat.classList, at = function (ms, f) { setTimeout(f, ms); };
    cat.style.transition = "none"; c.remove("in", "left", "sit", "moving"); void cat.getBoundingClientRect(); cat.style.transition = "";
    at(4000, function () { c.add("moving", "in"); });
    at(9000, function () { c.remove("moving"); c.add("sit"); });
    at(19000, function () { c.remove("sit"); c.add("left", "moving"); c.remove("in"); });
    at(24000, function () { c.remove("moving"); });
    at(30000, catCycle);
  }
  if (cat && !still) catCycle();

  // Horloge : minutes depuis minuit
  var setClock = function (m) {
    m = Math.round(m);
    $("hMin").setAttribute("transform", "rotate(" + (m % 60) * 6 + " 150 130)");
    $("hHour").setAttribute("transform", "rotate(" + (m % 720) / 2 + " 150 130)");
    var h = Math.floor(m / 60) % 24, mm = m % 60;
    $("clockTxt").textContent = h + ":" + (mm < 10 ? "0" : "") + mm;
  };

  var cls = function (name, on) { stage.classList.toggle(name, !!on); };
  var lang = function () { return document.documentElement.lang === "en" ? "en" : "fr"; };
  var type = function (el, full, p) { el.textContent = full.slice(0, Math.round(full.length * p)); };
  var op = function (id, v) { $(id).setAttribute("opacity", v); };

  // Boucles de vie par scene : [pose, visage, duree en ms, classes]
  var LOOPS = {
    0: [["type", "n", 2800], ["think", "u", 2800, "thinking"], ["type", "n", 1800], ["phone", "t", 3000],
        ["phone2", "t", 3400, "lean"], ["type", "n", 1600], ["none", "n", 700, "up"], ["none", "n", 1900, "up shelf walking"],
        ["none", "n", 1200, "up shelf reach took"], ["none", "n", 600, "up shelf carry took"], ["none", "n", 1900, "up carry took walking"],
        ["read", "r", 3200]],
    1: [["type", "s", 2800], ["head", "s", 3200], ["read", "s", 3000], ["type", "c", 3200, "sighing"], ["head", "c", 3000, "sighing"]],
    2: [["type", "h", 3200], ["read", "r", 2800], ["relax", "h", 2600]],
    p: [["type", "h", 4000], ["relax", "h", 2200]],
    7: [["relax", "h", 2800], ["type", "h", 1800], ["relax", "h", 1300, "lid-closed"], ["relax", "h", 3000, "lid-closed gone"]]
  };
  var LOOP_CLASSES = ["sighing", "lid-closed", "gone", "thinking", "lean", "up", "shelf", "walking", "reach", "carry", "took"];
  var loopKey = null, loopTimer = 0, loopIdx = 0;
  function applyBeat(b) {
    stage.dataset.pose = b[0]; stage.dataset.face = b[1];
    var on = (b[3] || "").split(" ");
    LOOP_CLASSES.forEach(function (c) { cls(c, on.indexOf(c) > -1); });
  }
  function startLoop(key) {
    if (key === loopKey) return;
    loopKey = key; clearTimeout(loopTimer); loopIdx = 0;
    var list = LOOPS[key];
    var beat = function () {
      var b = list[loopIdx % list.length];
      applyBeat(b);
      loopIdx++;
      if (!still && !document.hidden) loopTimer = setTimeout(beat, b[2]);
    };
    beat();
  }
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && loopKey !== null) { var k = loopKey; loopKey = null; startLoop(k); }
  });

  var fields = Array.prototype.slice.call(document.querySelectorAll("#p1 .fv"));
  var hls = document.querySelectorAll("#p1 .hl"), lks = document.querySelectorAll("#p1 .lk");
  var qls = document.querySelectorAll("#p2 .ql");
  var shifts = ["sh1", "sh2", "sh3"].map($);

  function render(i, t) {
    stage.dataset.scene = i;
    var night = false, panel = 0, absorb = false, logo = false, happy = false, dim = false;
    var fill = .15, mails = 2, minutes = 18 * 60;

    if (i === 0) { minutes = 18 * 60 + 6 * t; fill = .15 + t * .1; }
    else if (i === 1) {
      minutes = 18 * 60 + 10 + 277 * t; fill = .25 + t * .75; mails = 2 + Math.round(t * 5);
      night = t > .3;
    } else if (i === 2) { minutes = 18 * 60 + 2 * t; fill = 1; mails = MAILS; logo = true; absorb = t > .25; }
    else if (i >= 3 && i <= 6) { minutes = 16 * 60 + 40 + (i - 3) * 12 + t * 10; logo = true; absorb = true; dim = true; panel = i - 2; }
    else if (i === 7) { minutes = 17 * 60 + 30; logo = true; absorb = true; happy = true; fill = 0; mails = 0; }

    startLoop(i <= 2 || i === 7 ? i : "p");
    setClock(minutes);
    piles.forEach(function (p) { show(p.g, Math.round(p.n * fill)); p.g.classList.toggle("absorb", absorb); });
    show(mail, mails); mail.classList.toggle("absorb", absorb);
    $("sky").setAttribute("fill", night ? "#1E3A4A" : "#FDF1DC");
    cls("night-on", night); cls("cat-on", i === 0); cls("logo-on", logo); cls("happy-tag", happy); cls("dim", dim);
    stage.dataset.panel = panel;

    // Panneau 1 : facture lue champ par champ
    var p1 = i === 3 ? t : (i > 3 ? 1 : 0);
    for (var a = 0; a < fields.length; a++) {
      var s0 = .08 + a * .17;
      if (hls[a]) hls[a].style.opacity = seg(p1, s0, s0 + .06);
      if (lks[a]) lks[a].style.opacity = seg(p1, s0 + .04, s0 + .1);
      type(fields[a], fields[a].dataset.v, seg(p1, s0 + .08, s0 + .16));
    }
    op("ok1", p1 > .8 ? 1 : 0);

    // Panneau 2 : dictee, devis valide dans le document, envoi
    var p2 = i === 4 ? t : (i > 4 ? 1 : 0), d = $("dict"), L = lang();
    type(d, d.getAttribute("data-full-" + L), seg(p2, .04, .2));
    type($("dict2"), d.getAttribute("data-full2-" + L), seg(p2, .2, .34));
    for (var q = 0; q < qls.length; q++) qls[q].setAttribute("opacity", seg(p2, .36 + q * .07, .42 + q * .07));
    $("vbtn").style.transform = p2 > .6 && p2 < .67 ? "scale(.94)" : "";
    op("stamp", p2 > .64 ? 1 : 0);
    var ev = seg(p2, .7, .88), env = $("env");
    env.setAttribute("opacity", ev > 0 && ev < 1 ? 1 : 0);
    env.setAttribute("transform", "translate(" + (330 + ev * 300) + " " + (300 - Math.sin(ev * Math.PI) * 90 - ev * 40) + ") rotate(" + (ev * 14) + ")");
    op("sent", p2 > .86 ? 1 : 0);

    // Panneau 3 : retard de livraison, le planning se recale
    var p3 = i === 5 ? t : (i > 5 ? 1 : 0), sh = seg(p3, .3, .62) * 100, alert = p3 > .12 && p3 < .62;
    op("late", p3 > .12 && p3 < .8 ? 1 : 0);
    var r = $("dlv").querySelector("rect");
    r.setAttribute("fill", alert ? "#FDEAEA" : "#FFF"); r.setAttribute("stroke", alert ? "#DC2626" : "#64748B");
    $("dlv").setAttribute("transform", "translate(" + sh + " 0)");
    shifts.forEach(function (s) { s.setAttribute("transform", "translate(" + sh + " 0)"); });
    op("dep", 1 - seg(p3, .25, .35) + seg(p3, .62, .72));
    $("dep").setAttribute("transform", "translate(" + sh + " 0)");
    op("ok3", p3 > .78 ? 1 : 0);

    // Panneau 4 : relances automatiques
    var p4 = i === 6 ? t : (i > 6 ? 1 : 0);
    op("r1", seg(p4, .1, .2)); op("m1", seg(p4, .12, .22));
    op("r2", seg(p4, .35, .45)); op("m2", seg(p4, .37, .47));
    op("r3", seg(p4, .62, .72)); op("m3", seg(p4, .64, .74));
    op("st1", p4 > .7 ? 0 : 1); op("st2", p4 > .7 ? 1 : 0);

    // Legende (telephone)
    var cap = $("caption"), key = i + document.documentElement.lang;
    if (cap && cap.dataset.key !== key) {
      var first = !cap.dataset.key;
      cap.dataset.key = key;
      var put = function () {
        cap.innerHTML = steps[i].querySelector(".card").innerHTML;
        cap.querySelectorAll("a").forEach(function (a) { a.setAttribute("tabindex", "-1"); });
        cap.classList.remove("swap");
      };
      if (first) put(); else { cap.classList.add("swap"); clearTimeout(cap._t); cap._t = setTimeout(put, 200); }
    }

    var dots = document.querySelectorAll("#dots button");
    for (var n = 0; n < dots.length; n++) dots[n].classList.toggle("on", n === i);
  }

  // Navigation par points
  var dotsBox = $("dots");
  steps.forEach(function (st, n) {
    var b = document.createElement("button");
    b.type = "button"; b.setAttribute("aria-label", "Scène " + (n + 1));
    b.addEventListener("click", function () { st.scrollIntoView({ behavior: "smooth", block: "start" }); });
    dotsBox.appendChild(b);
  });

  var ticking = false;
  function update() {
    ticking = false;
    var vh = window.innerHeight, mobile = window.innerWidth <= 900;
    var line = mobile ? vh * .98 : vh * .55, idx = 0, local = 0;
    for (var k = 0; k < steps.length; k++) {
      var rc = steps[k].getBoundingClientRect();
      if (rc.top <= line) { idx = k; local = clamp((line - rc.top) / rc.height); }
    }
    render(idx, local);
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  document.addEventListener("flowka:lang", update);
  update();

  // Apparition douce des sections
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); en.target.classList.add("in-view"); io.unobserve(en.target); } });
  }, { threshold: .15 }) : null;
  document.querySelectorAll(".reveal").forEach(function (el) { io ? io.observe(el) : el.classList.add("in"); });

  // Menus de l'en-tete et bouton Appeler
  function toggler(btnId, boxId) {
    var btn = $(btnId), box = $(boxId);
    if (!btn || !box) return;
    btn.addEventListener("click", function (ev) {
      ev.stopPropagation();
      var open = box.hidden;
      closeAll();
      box.hidden = !open; btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    box.addEventListener("click", function (ev) { if (ev.target.closest("a,button")) setTimeout(closeAll, 0); });
    togglers.push([btn, box]);
  }
  var togglers = [];
  function closeAll() { togglers.forEach(function (p) { p[1].hidden = true; p[0].setAttribute("aria-expanded", "false"); }); }
  toggler("menu", "menuList"); toggler("langMenu", "langList"); toggler("callBtn", "callPop");
  document.addEventListener("click", function (ev) {
    if (!togglers.some(function (p) { return p[1].contains(ev.target); })) closeAll();
  });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") closeAll(); });
})();
