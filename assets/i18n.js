/* Flowka - bascule francais / anglais. Le francais est dans le HTML ; l'anglais est ici. */
(function () {
  var EN = {
    "title": "Flowka - Repetitive tasks, automated",
    "skip": "Skip to content",
    "t1.5": "6-month commitment", "t.start": "We start with a meeting, no commitment.", "nav.demo": "Demo", "nav.contact": "Contact", "nav.how": "How it works", "nav.pricing": "Pricing", "nav.founder": "Founder", "nav.faq": "Questions",
    "cta.short": "Book", "cta.book": "Book a slot", "cta.see": "Watch the demo", "cta.talk": "Let's talk",

    "s0.k": "6 pm. Your second shift begins.",
    "s0.t": "Invoices, quotes, reminders, scheduling: <em>we automate them.</em>",
    "s0.p": "For small businesses. From €490, then €99 a month.",
    "s0.hint": "Scroll, the story unfolds",
    "s1.k": "The problem",
    "s1.t": "Every evening, <em>the same tasks.</em>",
    "s1.p": "Retyping invoices, writing quotes, chasing clients, redoing the schedule. Hours taken from your actual work.",
    "s2.k": "The solution",
    "s2.t": "Flowka <em>takes over.</em>",
    "s2.p": "Flowka reads your documents and prepares the work. Nothing goes out without your approval.",
    "s3.k": "Invoices",
    "s3.t": "An invoice comes in, <em>it gets entered.</em>",
    "s3.p": "Supplier, date, VAT, amount: each piece of information goes into the right field.",
    "s4.k": "Quotes",
    "s4.t": "You dictate the quote, <em>it goes out.</em>",
    "s4.p": "You say what needs doing. Flowka writes the quote, you approve it, the client receives it.",
    "s5.k": "Scheduling",
    "s5.t": "A delay? <em>The schedule adjusts.</em>",
    "s5.p": "A delivery arrives a day late. Flowka moves the related tasks and suggests the new schedule.",
    "s6r.k": "Reminders",
    "s6r.t": "An unpaid invoice? <em>Flowka follows up.</em>",
    "s6r.p": "You approve the template once, then reminders go out on schedule.",
    "s6.k": "The result",
    "s6.t": "5:30 pm. <em>Done.</em>",
    "s6.p": "He closes the laptop and goes home.",
    "s6.n": "Illustrative example. Real gains are measured at your company during the diagnostic.",

    "svg.again": "Again…", "svg.saved": "9 h saved this week",
    "svg.d6": "Mon 18", "svg.d7": "Tue 19", "svg.d8": "Wed 20", "svg.d9": "Thu 21", "svg.d10": "Fri 22", "svg.tab1": "Projects", "svg.tab2": "Availability", "svg.trade": "Trade", "svg.tradeP": "Trade: plumbing", "svg.o1": "Electrical", "svg.o2": "Plumbing", "svg.o3": "Tiling", "svg.o4": "Painting", "svg.free": "Available", "svg.next": "Next slot: Inès, Thursday 14", "svg.auto": "Reminders sent on time", "svg.save": "Save", "sp.sub": "The solution", "sp.l1": "Invoices", "sp.l2": "Quotes", "sp.l3": "Schedule", "sp.l4": "Reminders", "svg.rec": "Recording…", "svg.next2": "4 painters, open slots this week", "svg.cal2": "February 2027", "svg.j30": "D+30 · due date", "svg.j45": "D+45 · 1st reminder", "svg.j60": "D+60 · 2nd reminder", "svg.soon": "Upcoming", "svg.p1": "flowka. · Supplier invoices", "svg.invoice": "INVOICE", "svg.vat": "VAT 20%", "svg.total": "Total incl. VAT",
    "svg.f1": "Supplier", "svg.f2": "Date", "svg.f3": "VAT", "svg.f4": "Total incl. VAT", "svg.saved1": "Saved",
    "svg.p2": "flowka. · New quote", "svg.quote": "QUOTE D-2027-014", "svg.client": "Client: Mrs Martin",
    "svg.l1": "Water heater 200 L", "svg.l2": "Labour, 2 h", "svg.l3": "Total excl. VAT",
    "svg.valid": "APPROVED", "svg.validate": "Approve and send", "svg.sent": "Sent to Mrs Martin",
    "svg.p3": "flowka. · Schedule", "svg.d1": "Mon 11", "svg.d2": "Tue 12", "svg.d3": "Wed 13", "svg.d4": "Thu 14", "svg.d5": "Fri 15", "svg.today": "today",
    "svg.late": "Tile delivery running late", "svg.adjusted": "3 tasks moved, schedule approved",
    "svg.sigh": "Sigh…", "svg.sentby": "by email, 6:07 pm",
    "svg.p4": "flowka. · Reminders", "svg.inv": "Invoice F-2027-031", "svg.due": "Due: 4 January",
    "svg.overdue": "Overdue", "svg.paid": "Paid", "svg.r0": "Invoice sent · 6 Jan", "svg.r1": "1st reminder · 20 Jan", "svg.r2": "2nd reminder · 3 Feb", "svg.r3": "3rd reminder · 17 Feb, scheduled", "svg.inv1": "Invoice", "svg.invs": "INVOICES", "svg.cal": "January 2027",

    "v.k": "Demo", "v.lab": "Demo", "v.t": "How it works.",
    "v.p": "From invoice to reminder. The video is in French.",
    "v.ph": "Video in production", "v.ph2": "Available early 2027. Until then, I'll show it to you live.",

    "b.k": "What Flowka automates",
    "b.t": "If a task comes back every week, it can be automated.",
    "b.p": "We start with the one that takes you the most time. You keep your tools whenever possible.",
    "b1.t": "Reading invoices", "b1.p": "Supplier invoices, delivery notes, receipts: read and filed for accounting.",
    "b2.t": "From email to quote", "b2.p": "A request comes in by email or by voice, the quote is ready to approve.",
    "b3.t": "Scheduling and appointments", "b3.p": "The schedule adjusts when something comes up. Reminders go out on their own.",
    "b4.t": "Payment reminders", "b4.p": "Reminders go out on set dates. Every Monday you see who owes what.",

    "pr.k": "Background",
    "pr.t": "Years of automating planning for manufacturers.",
    "pr.1": "years deploying planning tools", "pr.2": "proofs of concept delivered to manufacturers",
    "pr.3": "industries: pharma, automotive, aerospace…", "pr.4": "users trained on 4 continents",
    "pr.n": "Feedback from our first clients will appear here.",

    "a.k": "The approach", "a.t": "Four steps.",
    "a1.t": "Diagnostic", "a1.p": "By video call or at your place, we pick the task that costs you the most time.",
    "a2.t": "Written goal", "a2.p": "A measurable result and a fixed price, written down before we start.",
    "a3.t": "Setup", "a3.p": "Within days. I handle everything, there's nothing for you to install.",
    "a4.t": "Payment at D+30", "a4.p": "After checking the goal with you. Then a monthly subscription.",

    "t.k": "Pricing", "t.t": "Pricing.",
    "t0.tag": "To get started", "t0.t": "Diagnostic", "t0.a": "By appointment",
    "t0.1": "A review of your repetitive tasks", "t0.2": "A first task chosen together", "t0.3": "A gain indicator and a fixed price", "t0.4": "No commitment",
    "t1.tag": "Most popular", "t1.t": "Essential", "t.ht1": "one-off", "t.hm": "/ month", "t.ht": "excl. VAT",
    "t1.1": "One task automated end to end", "t1.2": "Payment 30 days after delivery", "t1.3": "Hosting and support included", "t1.4": "Data in your name",
    "t2.a": "On quote", "t2.tag": "Several automations", "t2.t": "Pilot",
    "t2.1": "Several connected tasks", "t2.2": "Custom demo before signing", "t2.3": "Price set at scoping", "t2.4": "Close follow-up",
    "t.fine": "Any licences are in your name.",

    "f.k": "The founder",
    "f.p1": "<strong>Hamza Salami</strong>, industrial software engineer, APICS CPIM certified. Over 8 years of experience, including 6 at Dassault Systèmes, deploying planning and production tools for manufacturers. He also works with Visiativ on industrial software projects.",
    "f.p2": "Based in Marseille, close to you.",
    "f.link": "See the full background",

    "q.k": "Questions", "q.t": "Frequently asked questions.",
    "q1.q": "Do I need to change software?", "q1.a": "No. We start from what you already use: email, invoicing software, calendar.",
    "q2.q": "Does the AI act on its own?", "q2.a": "It reads and prepares, within the limits you set. Quotes and invoices wait for your approval. For reminders, you approve the template once, then they go out on schedule.",
    "q3.q": "Where is my data?", "q3.a": "In accounts in your name whenever possible. If you stop, you keep everything.",
    "q4.q": "How is the result measured?", "q4.a": "During scoping we set an indicator, for example hours saved per week. It is indicative: we also look at your feedback, whether exactly what was agreed has been delivered, and whether the solution works well every time you use it.",
    "q5.q": "How long until we start?", "q5.a": "Usually a few days to two weeks after the diagnostic.",

    "c.t": "No more repetitive work.", "c.big": "Let's talk.",
    "c.call": "Call", "c.callnote": "Available Monday to Friday", "c.mail": "Email", "c.orbook": "Or book a slot",
    "foot.c": "Salami Consulting, Marseille", "foot.legal": "Legal notice", "foot.cv": "Background",

    "ml.t": "Legal notice", "ml.back": "Back to home",
    "ml.h1": "Publisher", "ml.h2": "Hosting", "ml.h3": "Personal data", "ml.h4": "Intellectual property",
    "ml.p1": "Flowka is a brand of Salami Consulting, sole proprietorship of Hamza Salami.<br>SIRET: 924 914 757 00035<br>Address: Centre Ubidoca 23198, 78 allée Primavera, 74370 Annecy, France<br>Phone: 06 30 87 01 17<br>Email: contact@flowka.dev<br>Publication director: Hamza Salami",
    "ml.p2": "The site is hosted by GitHub, Inc. (GitHub Pages), 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA.",
    "ml.p3": "This site sets no tracking or advertising cookies and has no form. Appointments are handled by Calendly and WhatsApp conversations by WhatsApp, under their own privacy policies. For any question about your data, contact Hamza Salami at 06 30 87 01 17.",
    "ml.p4": "The texts, drawings and graphic elements of this site belong to Salami Consulting unless stated otherwise. Reproduction without permission is prohibited. Music in the demo video: \"Minimalist\" by Sascha Ende, CC BY 4.0 licence."
  };

  var FR = {};
  var nodes = function () { return document.querySelectorAll("[data-i18n]"); };

  function apply(lang) {
    var list = nodes();
    for (var i = 0; i < list.length; i++) {
      var el = list[i], k = el.getAttribute("data-i18n"), svg = el instanceof SVGElement;
      if (!(k in FR)) FR[k] = svg ? el.textContent : el.innerHTML;
      var v = lang === "en" && EN[k] !== undefined ? EN[k] : FR[k];
      if (svg) el.textContent = v; else el.innerHTML = v;
    }
    if (!("title" in FR)) FR.title = document.title;
    document.title = lang === "en" && EN.title && document.body.dataset.page !== "legal" ? EN.title : (lang === "en" && document.body.dataset.page === "legal" ? "Legal notice - Flowka" : FR.title);
    document.documentElement.lang = lang;
    var b = document.getElementById("lang");
    if (b) b.innerHTML = lang === "en" ? "<b>EN</b> (FR)" : "<b>FR</b> (EN)";
    var code = document.getElementById("langCode");
    if (code) code.textContent = lang.toUpperCase();
    document.querySelectorAll("[data-lang]").forEach(function (x) { x.setAttribute("aria-current", x.getAttribute("data-lang") === lang ? "true" : "false"); });
    try { localStorage.setItem("flowka-lang", lang); } catch (e) {}
    document.dispatchEvent(new Event("flowka:lang"));
  }

  function start() {
    var q = new URLSearchParams(location.search).get("lang"), saved = null;
    try { saved = localStorage.getItem("flowka-lang"); } catch (e) {}
    var lang = q === "en" || q === "fr" ? q : (saved || "fr");
    if (lang === "en") apply("en");
    var b = document.getElementById("lang");
    if (b) b.addEventListener("click", function () { apply(document.documentElement.lang === "en" ? "fr" : "en"); });
    document.querySelectorAll("[data-lang]").forEach(function (x) {
      x.addEventListener("click", function () { apply(x.getAttribute("data-lang")); });
    });
    if (lang !== "en") apply("fr");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
