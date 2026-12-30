/* Flowka - histoire au defilement : pilote le decor 3D (assets/scene3d.js) et les panneaux. */
(function () {
  var stage = document.getElementById("stage");
  if (!stage) return;
  var steps = Array.prototype.slice.call(document.querySelectorAll(".step"));
  var $ = function (id) { return document.getElementById(id); };
  var clamp = function (v) { return Math.max(0, Math.min(1, v)); };
  var seg = function (t, a, b) { return clamp((t - a) / (b - a)); };
  var NS = "http://www.w3.org/2000/svg";
  var cls = function (name, on) { stage.classList.toggle(name, !!on); };
  var lang = function () { return document.documentElement.lang === "en" ? "en" : "fr"; };
  var type = function (el, full, p) { el.textContent = full.slice(0, Math.round(full.length * p)); };
  var op = function (id, v) { $(id).setAttribute("opacity", v); };

  var fields = Array.prototype.slice.call(document.querySelectorAll("#p1 .fv"));
  var hls = document.querySelectorAll("#p1 .hl"), lks = document.querySelectorAll("#p1 .lk");
  var qls = document.querySelectorAll("#p2 .ql");
  var shifts = ["sh1", "sh2", "sh3"].map($);

  function render(i, t, n) {
    stage.dataset.scene = i;
    cls("dim", i >= 3 && i <= 6);
    stage.dataset.panel = i >= 3 && i <= 6 ? i - 2 : 0;
    if (window.FlowkaScene) window.FlowkaScene.set(i, t);

    // Panneau 1 : facture lue champ par champ
    var p1 = i === 3 ? clamp(t / .5) : (i > 3 ? 1 : 0);
    for (var a = 0; a < fields.length; a++) {
      var s0 = .08 + a * .17;
      if (hls[a]) hls[a].style.opacity = seg(p1, s0, s0 + .06);
      if (lks[a]) lks[a].style.opacity = seg(p1, s0 + .04, s0 + .1);
      type(fields[a], fields[a].dataset.v, seg(p1, s0 + .08, s0 + .16));
    }
    op("ok1", p1 > .8 ? 1 : 0);

    // Panneau 2 : dictee, devis valide dans le document, envoi
    var p2 = i === 4 ? clamp(t / .5) : (i > 4 ? 1 : 0), d = $("dict"), L = lang();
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
    var p3 = i === 5 ? clamp(t / .5) : (i > 5 ? 1 : 0), sh = seg(p3, .3, .62) * 100, alert = p3 > .12 && p3 < .62;
    op("late", p3 > .12 && p3 < .8 ? 1 : 0);
    var r = $("dlv").querySelector("rect");
    r.setAttribute("fill", alert ? "#FDEAEA" : "#FFF"); r.setAttribute("stroke", alert ? "#DC2626" : "#64748B");
    $("dlv").setAttribute("transform", "translate(" + sh + " 0)");
    shifts.forEach(function (s) { s.setAttribute("transform", "translate(" + sh + " 0)"); });
    op("dep", 1 - seg(p3, .25, .35) + seg(p3, .62, .72));
    $("dep").setAttribute("transform", "translate(" + sh + " 0)");
    op("ok3", p3 > .78 ? 1 : 0);

    // Panneau 4 : relances automatiques
    var p4 = i === 6 ? clamp(t / .5) : (i > 6 ? 1 : 0);
    op("r1", seg(p4, .1, .2)); op("m1", seg(p4, .12, .22));
    op("r2", seg(p4, .35, .45)); op("m2", seg(p4, .37, .47));
    op("r3", seg(p4, .62, .72)); op("m3", seg(p4, .64, .74));
    op("st1", p4 > .7 ? 0 : 1); op("st2", p4 > .7 ? 1 : 0);

    // Legende (telephone)
    var cap = $("caption"), key = n + document.documentElement.lang;
    if (cap && cap.dataset.key !== key) {
      var first = !cap.dataset.key;
      cap.dataset.key = key;
      var put = function () {
        cap.innerHTML = steps[n].querySelector(".card").innerHTML;
        cap.querySelectorAll("a").forEach(function (a) { a.setAttribute("tabindex", "-1"); });
        cap.classList.remove("swap");
      };
      if (first) put(); else { cap.classList.add("swap"); clearTimeout(cap._t); cap._t = setTimeout(put, 200); }
    }

    var dots = document.querySelectorAll("#dots button");
    for (var n2 = 0; n2 < dots.length; n2++) dots[n2].classList.toggle("on", n2 === n);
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
    var svg = stage.querySelector(".scene-wrap svg"), vb = mobile ? "66 66 672 424" : "20 40 760 530";
    if (svg && svg.getAttribute("viewBox") !== vb) svg.setAttribute("viewBox", vb);
    var line = mobile ? vh * .98 : vh * .55, idx = 0, local = 0;
    for (var k = 0; k < steps.length; k++) {
      var rc = steps[k].getBoundingClientRect();
      if (k > 0 && !mobile) {
        // sur ordinateur, une etape devient active quand son texte arrive vers le milieu de l'ecran
        var c = rc.top + rc.height / 2, mid = vh * .45;
        if (c <= mid + rc.height / 2) { idx = k; local = clamp((mid + rc.height / 2 - c) / rc.height); }
      } else if (rc.top <= line) { idx = k; local = clamp((line - rc.top) / rc.height); }
    }
    // 6 etapes visibles -> 8 temps du decor : accueil (jour puis nuit), solution, 4 taches, fin a 17 h 30
    var oi, ot;
    if (idx === 0) {
      var r0 = steps[0].getBoundingClientRect(), a0 = clamp((line - (r0.top + window.scrollY)) / r0.height);
      var u = seg(local, a0 + .02, .97);
      if (u < .12) { oi = 0; ot = u / .12; } else { oi = 1; ot = seg(u, .12, 1); }
    } else if (idx === 1) { oi = 2; ot = local; }
    else if (idx <= 4) { oi = idx + 1; ot = local; }
    else if (local < .62) { oi = 6; ot = local / .62; }
    else { oi = 7; ot = seg(local, .62, 1); }
    // apres l'histoire : le decor suit la section au milieu de l'ecran
    var story = document.getElementById("histoire"), sr = story.getBoundingClientRect(), on = sr.bottom > (mobile ? vh - 8 : vh * .45);
    document.body.classList.toggle("story-on", on);
    if (!on && window.FlowkaScene) {
      var names = ["pay", "play", "calm", "faq", "visio"], pick = "pay";
      document.querySelectorAll("[data-fond]").forEach(function (el) { var b = el.getBoundingClientRect(); if (b.top < vh * .5 && b.bottom > vh * .5 && el.dataset.fond !== "none") pick = el.dataset.fond; });
      window.FlowkaScene.set(8 + Math.max(0, names.indexOf(pick)), 0);
      return;
    }
    render(oi, ot, idx);
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  document.addEventListener("flowka:lang", update);
  document.addEventListener("flowka:scene", update);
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
