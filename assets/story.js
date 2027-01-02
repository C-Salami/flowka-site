/* Flowka - histoire au defilement : pilote le decor 3D (assets/scene3d.js) et les panneaux. */
(function () {
  var stage = document.getElementById("stage");
  if (!stage) return;
  var steps = Array.prototype.slice.call(document.querySelectorAll(".step"));
  var $ = function (id) { return document.getElementById(id); };
  var clamp = function (v) { return Math.max(0, Math.min(1, v)); };
  var seg = function (t, a, b) { return clamp((t - a) / (b - a)); };
  var ease = function (k) { return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
  var NS = "http://www.w3.org/2000/svg";
  var cls = function (name, on) { stage.classList.toggle(name, !!on); };
  var lang = function () { return document.documentElement.lang === "en" ? "en" : "fr"; };
  var type = function (el, full, p) { el.textContent = full.slice(0, Math.round(full.length * p)); };
  var op = function (id, v) { $(id).setAttribute("opacity", v); };

  var fields = Array.prototype.slice.call(document.querySelectorAll("#p1 .fv"));
  var hls = document.querySelectorAll("#p1 .hl"), lks = document.querySelectorAll("#p1 .lk");
  var qls = document.querySelectorAll("#p2 .ql");
  
  function render(i, t, n) {
    stage.dataset.scene = i;
    cls("dim", i >= 3 && i <= 6);
    stage.dataset.panel = i >= 3 && i <= 6 ? i - 2 : 0;
    if (window.FlowkaScene) window.FlowkaScene.set(i, t);

    var sx = function (id, v) { $(id).style.transform = v; };
    var cur = function (id, t0, t1, x0, y0, x1, y1, press, t2) {
      var k = ease(seg(pp, t0, t1)), on = pp > t0 - .02 && pp < (t2 || t1 + .08);
      $(id).setAttribute("opacity", on ? 1 : 0);
      $(id).setAttribute("transform", "translate(" + (x0 + (x1 - x0) * k) + " " + (y0 + (y1 - y0) * k) + ") scale(" + (press ? .86 : 1) + ")");
    };
    var pp;

    // Panneau 1 : facture lue champ par champ, puis clic sur Enregistrer
    var p1 = i === 3 ? seg(t, .03, .8) : (i > 3 ? 1 : 0); pp = p1;
    for (var a = 0; a < fields.length; a++) {
      var s0 = .05 + a * .15;
      if (hls[a]) hls[a].style.opacity = seg(p1, s0, s0 + .05);
      if (lks[a]) lks[a].style.opacity = seg(p1, s0 + .04, s0 + .08);
      type(fields[a], fields[a].dataset.v, seg(p1, s0 + .07, s0 + .14));
    }
    cur("cur1", .66, .76, 470, 330, 612, 432, p1 > .76 && p1 < .8, .84);
    sx("sv1", p1 > .76 && p1 < .8 ? "scale(.95)" : ""); $("sv1").style.transformOrigin = "620px 437px";
    op("sv1", p1 > .8 ? 0 : 1); op("ok1", p1 > .8 ? 1 : 0);

    // curseur anime par etapes : [t, x, y, clic]
    var curK = function (id, fr, p) {
      var el = $(id), on = p >= fr[0][0] && p <= fr[fr.length - 1][0] + .02;
      el.setAttribute("opacity", on ? 1 : 0); if (!on) return;
      var k = 0; while (k < fr.length - 2 && p > fr[k + 1][0]) k++;
      var A = fr[k], B = fr[k + 1], e = ease(seg(p, A[0], B[0])), click = (B[3] && p > B[0] - .012 && p < B[0] + .012) || (A[3] && p < A[0] + .012);
      el.setAttribute("transform", "translate(" + (A[1] + (B[1] - A[1]) * e) + " " + (A[2] + (B[2] - A[2]) * e) + ") scale(" + (click ? .84 : 1) + ")");
    };

    // Panneau 2 : dictee sur le telephone, transcription lettre par lettre, lignes du devis, clic, tampon, envoi
    var p2 = i === 4 ? seg(t, .03, .8) : (i > 4 ? 1 : 0), d = $("dict"), L = lang(), recOn = p2 > .02 && p2 < .27;
    op("rings", recOn ? 1 : 0); op("rec", recOn ? 1 : 0); op("vmsg", seg(p2, .27, .3));
    type(d, d.getAttribute("data-full-" + L), seg(p2, .04, .26));
    type($("dict2"), d.getAttribute("data-full2-" + L), seg(p2, .26, .4));
    for (var q = 0; q < qls.length; q++) qls[q].setAttribute("opacity", seg(p2, .42 + q * .05, .46 + q * .05));
    curK("cur2", [[.55, 420, 320], [.63, 590, 398], [.66, 590, 398, 1], [.7, 600, 410]], p2);
    $("vbtn").style.transform = p2 > .645 && p2 < .675 ? "scale(.94)" : "";
    op("stamp", p2 > .67 ? 1 : 0);
    op("sent", seg(p2, .7, .74));

    // Panneau 3 : retard, taches recalees sur place, clic sur Disponibilites, metier deja choisi, Plomberie puis Peinture
    var p3 = i === 5 ? seg(t, .03, .88) : (i > 5 ? 1 : 0);
    var grow = ease(seg(p3, .2, .34)), sh = grow * 104, alert = p3 > .1 && p3 < .38;
    op("late", seg(p3, .1, .13) * (1 - seg(p3, .36, .39))); op("dlvw", alert ? 1 : 0);
    var r = $("dlv").querySelector("rect");
    r.setAttribute("fill", alert ? "#FDEAEA" : "#FFF"); r.setAttribute("stroke", alert ? "#DC2626" : "#64748B");
    r.setAttribute("width", 121 + sh); $("dlvw").setAttribute("transform", "translate(" + sh + " 0)");
    ["sh1", "sh2", "sh3"].forEach(function (id) { $(id).setAttribute("transform", "translate(" + sh + " 0)"); });
    op("dep", 1); $("dep").setAttribute("transform", "translate(" + sh + " 0)");
    op("ok3", p3 > .39 && p3 < .5 ? 1 : 0);
    var tab = ease(seg(p3, .5, .54));
    op("gv", 1 - tab); op("avv", tab);
    $("tabu").setAttribute("x", 300 + 72 * tab); $("tabu").setAttribute("width", 48 + 40 * tab);
    var tt = $("tabs").querySelectorAll("text"); tt[0].style.fill = tab > .5 ? "#64748B" : ""; tt[1].style.fill = tab > .5 ? "" : "#64748B";
    curK("cur3", [[.42, 470, 330], [.49, 410, 94], [.5, 410, 94, 1], [.56, 640, 95], [.585, 640, 95, 1], [.63, 640, 146], [.66, 640, 146, 1], [.76, 650, 250], [.8, 640, 95], [.82, 640, 95, 1], [.86, 640, 198], [.88, 640, 198, 1], [.92, 660, 300]], p3);
    var dOpen = (p3 > .585 && p3 < .665) || (p3 > .82 && p3 < .885);
    op("dd", dOpen ? 1 : 0); $("ddh").setAttribute("y", p3 < .7 ? (p3 > .61 ? 140 : 114) : (p3 > .85 ? 192 : 114));
    var toP = ease(seg(p3, .665, .7)), toW = ease(seg(p3, .885, .92));
    op("selE", 1 - toP); op("selP", toP * (1 - toW)); op("selW", toW);
    op("avE", 1 - toP); op("avP", toP * (1 - toW)); op("avW", toW);
    op("nxP", p3 > .7 && p3 < .8 ? 1 : 0); op("nxW", p3 > .93 ? 1 : 0);

    // Panneau 4 : la facture en retard, fleches vers les deux calendriers, relances a J+45 et J+60
    var p4 = i === 6 ? seg(t, .03, .85) : (i > 6 ? 1 : 0);
    op("a0", seg(p4, .04, .1)); op("m0", seg(p4, .08, .13));
    [["rl0", "m1", .22], ["rl1", "m2", .4], ["rl2", "m3", .58]].forEach(function (z) { op(z[0], seg(p4, z[2], z[2] + .05)); op(z[1], seg(p4, z[2] + .05, z[2] + .1)); });
    op("ok4", seg(p4, .74, .78));

    // Arrivee de Flowka en plein ecran
    var spl = $("splash");
    if (spl) { var so = i === 2 ? seg(t, .1, .2) * (1 - seg(t, .36, .46)) : 0; spl.style.opacity = so; spl.style.visibility = so > .01 ? "visible" : "hidden"; spl.firstChild.style.transform = "scale(" + (.94 + .06 * seg(t, .1, .3) + .1 * seg(t, .36, .46)) + ")"; }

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

  // Defilement par etapes : chaque arret joue sa scene tout seul, sans avoir a faire defiler
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (!location.hash) window.scrollTo(0, 0);
  var snaps = [[0, 0, 9000], [0, 1, 7500], [1, 0, 6200], [2, 0, 6500], [3, 0, 7000], [4, 0, 11000], [5, 0, 11500]];
  var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var act = -1, t0 = 0, raf = 0;
  function snapTop(k, vh) { var z = snaps[k]; return steps[z[0]].getBoundingClientRect().top + z[1] * vh; }
  function pickSnap(vh) { var k = 0; for (var j = 0; j < snaps.length; j++) if (snapTop(j, vh) <= vh * .5) k = j; return k; }
  function frame() {
    raf = 0;
    var vh = window.innerHeight, mobile = window.innerWidth <= 900;
    var svg = stage.querySelector(".scene-wrap svg"), vb = mobile ? "66 66 672 424" : "20 40 760 530";
    if (svg && svg.getAttribute("viewBox") !== vb) svg.setAttribute("viewBox", vb);
    var story = document.getElementById("histoire"), sr = story.getBoundingClientRect(), on = sr.bottom > (mobile ? vh - 8 : vh * .45);
    document.body.classList.toggle("story-on", on);
    if (!on) {
      act = -1;
      if (window.FlowkaScene) {
        var names = ["pay", "play", "calm", "faq", "visio"], pick = "pay";
        document.querySelectorAll("[data-fond]").forEach(function (el) { var b = el.getBoundingClientRect(); if (b.top < vh * .5 && b.bottom > vh * .5 && el.dataset.fond !== "none") pick = el.dataset.fond; });
        document.body.dataset.fond = pick;
        window.FlowkaScene.set(8 + Math.max(0, names.indexOf(pick)), 0);
      }
      return;
    }
    document.body.dataset.fond = "";
    var k = pickSnap(vh), now = performance.now();
    if (k !== act) { act = k; t0 = now; }
    var dur = snaps[k][2], local = calm ? 1 : clamp((now - t0) / dur), n = snaps[k][0];
    var oi, ot;
    if (k === 0) { oi = 0; ot = local; }
    else if (k === 1) { oi = 1; ot = local; }
    else if (k === 2) { oi = 2; ot = local; }
    else if (k <= 5) { oi = k; ot = local; }
    else if (local < .62) { oi = 6; ot = local / .62; }
    else { oi = 7; ot = Math.min(.98, seg(local, .62, 1)); }
    if (!mobile) for (var c = 0; c < steps.length; c++) {
      var o = c === n ? (c === 1 ? seg(local, .4, .5) : 1) : 0;
      steps[c].querySelector(".card").style.opacity = o;
      steps[c].classList.toggle("act", o > .5);
    }
    render(oi, ot, n);
    if (local < 1) raf = requestAnimationFrame(frame);
  }
  function update() { if (!raf) raf = requestAnimationFrame(frame); }
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  document.addEventListener("flowka:lang", function () { fitPills(); update(); });
  document.addEventListener("flowka:scene", update);

  // Dans l'histoire, un geste = une scene : les crans suivants sont absorbes le temps que la scene se joue
  var lockUntil = 0, armed = true, idleT = 0;
  function snapY(k) { var vh = window.innerHeight; return snapTop(k, vh) + window.scrollY; }
  function inStory() { var last = snapY(snaps.length - 1); return window.scrollY <= last + 4; }
  function go(dir) {
    var vh = window.innerHeight, k = pickSnap(vh), nk = k + dir, y;
    if (nk < 0) return;
    if (nk >= snaps.length) y = document.getElementById("tarifs").getBoundingClientRect().top + window.scrollY;
    else y = snapY(nk);
    lockUntil = performance.now() + 2200; armed = false;
    window.scrollTo({ top: y, behavior: "smooth" });
  }
  window.addEventListener("wheel", function (ev) {
    if (window.innerWidth <= 900 || Math.abs(ev.deltaY) < Math.abs(ev.deltaX) || !inStory()) return;
    var dir = ev.deltaY > 0 ? 1 : -1;
    if (dir < 0 && window.scrollY < 2) return;
    ev.preventDefault();
    clearTimeout(idleT); idleT = setTimeout(function () { armed = true; }, 350);
    if (!armed || performance.now() < lockUntil) return;
    go(dir);
  }, { passive: false });
  window.addEventListener("keydown", function (ev) {
    if (window.innerWidth <= 900 || !inStory() || ev.target.closest && ev.target.closest("input,textarea,select,button,a,summary")) return;
    var dir = { ArrowDown: 1, PageDown: 1, " ": 1, ArrowUp: -1, PageUp: -1 }[ev.key];
    if (!dir) return;
    ev.preventDefault();
    if (performance.now() < lockUntil) return;
    armed = true; go(dir);
  });

  // pastilles et etiquettes a la largeur de leur texte
  function fitPills() {
    ["late", "ok3", "nxP", "nxW", "ok4", "sent"].forEach(function (id) {
      var g = $(id); if (!g) return; var r = g.querySelector("rect"), t = g.querySelector("text");
      var w = t.getComputedTextLength(); if (!w) return;
      var x = +t.getAttribute("x"), rx = +r.getAttribute("x");
      r.setAttribute("width", Math.round(x - rx + w + 18));
    });
    document.querySelectorAll("#p4 .tag").forEach(function (g) {
      var r = g.querySelector("rect"), t = g.querySelector("text"), w = t.getComputedTextLength(); if (!w) return;
      r.setAttribute("width", Math.round(w + 16));
    });
  }
  // les textes SVG se mesurent une fois le panneau affichable
  setTimeout(fitPills, 300); if (document.fonts) document.fonts.ready.then(fitPills);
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
  toggler("menu", "menuList"); toggler("langMenu", "langList");
  var modal = $("modal");
  function openModal(kind) { modal.dataset.kind = kind; modal.hidden = false; requestAnimationFrame(function () { modal.classList.add("open"); }); $("modalX").focus(); }
  function closeModal() { modal.classList.remove("open"); setTimeout(function () { modal.hidden = true; }, 250); }
  if (modal) {
    $("callBtn").addEventListener("click", function () { openModal("call"); });
    $("mailBtn").addEventListener("click", function () { openModal("mail"); });
    $("modalX").addEventListener("click", closeModal);
    modal.addEventListener("click", function (ev) { if (ev.target === modal) closeModal(); });
    document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && !modal.hidden) closeModal(); });
  }
  document.addEventListener("click", function (ev) {
    if (!togglers.some(function (p) { return p[1].contains(ev.target); })) closeAll();
  });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") closeAll(); });
})();
