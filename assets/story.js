/* Flowka - histoire animee pilotee par le defilement. Sans dependance. */
(function () {
  var stage = document.getElementById("stage");
  if (!stage) return;
  var steps = Array.prototype.slice.call(document.querySelectorAll(".step"));
  var $ = function (id) { return document.getElementById(id); };
  var clamp = function (v) { return Math.max(0, Math.min(1, v)); };
  var seg = function (t, a, b) { return clamp((t - a) / (b - a)); };
  var NS = "http://www.w3.org/2000/svg";

  // Pile de papiers et courrier, dessines une fois
  var pile = $("pile"), mail = $("mail"), SHEETS = 14, MAILS = 6;
  for (var i = 0; i < SHEETS; i++) {
    var r = document.createElementNS(NS, "rect");
    var off = (i % 3) * 3 - 3;
    r.setAttribute("x", 196 + off); r.setAttribute("y", 348 - i * 7);
    r.setAttribute("width", 96); r.setAttribute("height", 8); r.setAttribute("rx", 1.5);
    r.setAttribute("class", "ln fw thin");
    pile.appendChild(r);
  }
  for (var j = 0; j < MAILS; j++) {
    var g = document.createElementNS(NS, "g");
    g.setAttribute("transform", "translate(" + (510 + (j % 2) * 6) + " " + (334 - j * 9) + ") rotate(" + ((j % 2) ? 4 : -3) + ")");
    g.innerHTML = '<rect width="46" height="24" rx="3" class="ln fw thin"/><path d="M2 2L23 14L44 2" class="ln thin"/>';
    mail.appendChild(g);
  }
  var show = function (group, n) {
    var kids = group.children;
    for (var k = 0; k < kids.length; k++) kids[k].style.opacity = k < n ? 1 : 0;
  };

  // Horloge
  var setClock = function (minutes) {
    var m = Math.round(minutes);
    $("hMin").setAttribute("transform", "rotate(" + (m % 60) * 6 + " 140 122)");
    $("hHour").setAttribute("transform", "rotate(" + ((6 * 60 + m) / 2) + " 140 122)");
    var h = 18 + Math.floor(m / 60), mm = m % 60;
    $("clockTxt").textContent = h + ":" + (mm < 10 ? "0" : "") + mm;
  };

  var cls = function (name, on) { stage.classList.toggle(name, !!on); };
  var lang = function () { return document.documentElement.lang === "en" ? "en" : "fr"; };
  var type = function (el, full, p) { el.textContent = full.slice(0, Math.round(full.length * p)); };

  var fields = Array.prototype.slice.call(document.querySelectorAll("#p1 .fv"));
  var hls = document.querySelectorAll("#p1 .hl"), lks = document.querySelectorAll("#p1 .lk");
  var qls = document.querySelectorAll("#p2 .ql");

  function render(i, t) {
    stage.dataset.scene = i;
    var night = false, pose = "a", face = "n", panel = 0, absorb = false, logo = false, thought = false, happy = false, dim = false;
    var sheets = 4, mails = 2, minutes = 0;

    if (i === 1) {
      minutes = 287 * t; sheets = 4 + Math.round(t * 10); mails = 2 + Math.round(t * 4);
      night = t > .45; pose = t > .35 ? "b" : "a"; face = t > .25 ? "s" : "n"; thought = t > .55;
    } else if (i === 2) {
      minutes = 5 * t; sheets = SHEETS; mails = MAILS; logo = true; absorb = t > .3; face = t > .55 ? "h" : "n";
    } else if (i >= 3 && i <= 5) {
      minutes = 5 + (i - 3) * 3 + t * 3; logo = true; absorb = true; dim = true; panel = i - 2; face = "h";
    } else if (i === 6) {
      minutes = 30; logo = true; absorb = true; pose = "c"; face = "h"; happy = t > .1; sheets = 0; mails = 0;
    }

    setClock(minutes);
    show(pile, sheets); show(mail, mails);
    pile.classList.toggle("absorb", absorb); mail.classList.toggle("absorb", absorb);
    $("sky").setAttribute("fill", night ? "#1E3A4A" : "#FDF1DC");
    cls("night-on", night); cls("logo-on", logo); cls("show-thought", thought); cls("happy-tag", happy); cls("dim", dim);
    stage.dataset.pose = pose; stage.dataset.face = face; stage.dataset.panel = panel;

    // Panneau 1 : facture
    var p1 = i === 3 ? t : (i > 3 ? 1 : 0);
    for (var a = 0; a < 4; a++) {
      var s0 = .08 + a * .17;
      hls[a].style.opacity = seg(p1, s0, s0 + .06);
      lks[a].style.opacity = seg(p1, s0 + .04, s0 + .1);
      type(fields[a], fields[a].dataset.v, seg(p1, s0 + .08, s0 + .16));
    }
    $("ok1").setAttribute("opacity", p1 > .8 ? 1 : 0);

    // Panneau 2 : dictee, devis, envoi
    var p2 = i === 4 ? t : (i > 4 ? 1 : 0), d = $("dict"), L = lang();
    type(d, d.getAttribute("data-full-" + L), seg(p2, .04, .22));
    type($("dict2"), d.getAttribute("data-full2-" + L), seg(p2, .22, .36));
    for (var q = 0; q < qls.length; q++) qls[q].setAttribute("opacity", seg(p2, .38 + q * .08, .44 + q * .08));
    var press = p2 > .64 && p2 < .72;
    $("vbtn").style.transform = press ? "scale(.94)" : "";
    $("stamp").setAttribute("opacity", p2 > .68 ? 1 : 0);
    var e = seg(p2, .72, .9), env = $("env");
    env.setAttribute("opacity", e > 0 && e < 1 ? 1 : 0);
    env.setAttribute("transform", "translate(" + (330 + e * 300) + " " + (300 - Math.sin(e * Math.PI) * 90 - e * 40) + ") rotate(" + (e * 14) + ")");
    $("sent").setAttribute("opacity", p2 > .88 ? 1 : 0);

    // Panneau 3 : planning
    var p3 = i === 5 ? t : (i > 5 ? 1 : 0), sh = seg(p3, .32, .62) * 96;
    $("late").setAttribute("opacity", p3 > .12 && p3 < .78 ? 1 : 0);
    $("b2").setAttribute("transform", "translate(" + sh + " 0)");
    $("b3").setAttribute("transform", "translate(" + sh + " 0)");
    $("b2").setAttribute("fill", p3 > .12 && p3 < .62 ? "#FDEAEA" : "#D8E8FB");
    $("ok3").setAttribute("opacity", p3 > .78 ? 1 : 0);

    // Legende (telephone)
    var cap = $("caption"), key = i + document.documentElement.lang;
    if (cap && cap.dataset.key !== key) {
      var first = !cap.dataset.key;
      cap.dataset.key = key;
      var fill = function () {
        cap.innerHTML = steps[i].querySelector(".card").innerHTML;
        cap.querySelectorAll("a").forEach(function (a) { a.setAttribute("tabindex", "-1"); });
        cap.classList.remove("swap");
      };
      if (first) fill(); else { cap.classList.add("swap"); clearTimeout(cap._t); cap._t = setTimeout(fill, 200); }
    }

    // Points de progression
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
})();
