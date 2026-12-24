/* Flowka - bascule francais / anglais. Le francais est dans le HTML ; l'anglais est ici. */
(function () {
  var EN = {
    "title": "Flowka - Repetitive tasks, automated",
    "skip": "Skip to content",
    "nav.how": "How it works", "nav.pricing": "Pricing", "nav.founder": "Founder", "nav.faq": "Questions",
    "cta.short": "Book", "cta.book": "Book a slot", "cta.see": "See how", "cta.talk": "Let's talk",

    "s0.k": "6:00 pm · The office",
    "s0.t": "6 pm. Your second shift <em>begins.</em>",
    "s0.p": "The job site is done. What's left: invoices, quotes, reminders, the schedule. Flowka takes care of them, you keep the decisions.",
    "s0.hint": "Scroll, the story unfolds",
    "s1.k": "The problem",
    "s1.t": "Every evening. <em>The same tasks.</em>",
    "s1.p": "Retyping invoices. Writing quotes. Chasing payments. Redoing the schedule. Hours that don't serve your trade, and a team that grumbles.",
    "s2.k": "The solution",
    "s2.t": "Flowka. <em>Repetitive work goes to the machine.</em>",
    "s2.p": "A business workspace that reads your documents, understands the context, prepares and sends. AI acts within the limits you set. You approve.",
    "s3.k": "In action · Invoices",
    "s3.t": "An invoice arrives. <em>Everything files itself.</em>",
    "s3.p": "Supplier, date, amount, VAT: each piece of information is read and placed in the right field. No more retyping.",
    "s4.k": "In action · Quotes",
    "s4.t": "You dictate. <em>The quote goes out.</em>",
    "s4.p": "Say what needs doing, from the site or the car. It's transcribed, formatted, you approve with one tap, the client receives it.",
    "s5.k": "In action · Scheduling",
    "s5.t": "Something comes up? <em>The schedule follows.</em>",
    "s5.p": "A late delivery shifts everything. Flowka reorganises the tasks and suggests the new schedule. One click to approve.",
    "s6r.k": "In action · Reminders",
    "s6r.t": "An invoice overdue? <em>The reminder goes out on its own.</em>",
    "s6r.p": "A polite email at D+7, an SMS at D+15, at the right time and in the right tone. You see who owes what, and the payment comes in without you writing a line.",
    "s6.k": "The result",
    "s6.t": "5:30 pm. <em>Done.</em>",
    "s6.p": "1 hour instead of 10. He closes the laptop and heads home. The rest can wait until tomorrow, or will get done on its own.",
    "s6.n": "Illustrative example. Real gains are measured at your company during the diagnostic.",

    "svg.again": "Again…", "svg.saved": "9 h saved this week",
    "svg.p1": "flowka. · Supplier invoices", "svg.invoice": "INVOICE", "svg.vat": "VAT 20%", "svg.total": "Total incl. VAT",
    "svg.f1": "Supplier", "svg.f2": "Date", "svg.f3": "VAT", "svg.f4": "Total incl. VAT", "svg.saved1": "Saved",
    "svg.p2": "flowka. · New quote", "svg.quote": "QUOTE D-2027-014", "svg.client": "Client: Mrs Martin",
    "svg.l1": "Water heater 200 L", "svg.l2": "Labour, 2 h", "svg.l3": "Total excl. VAT",
    "svg.valid": "APPROVED", "svg.validate": "Approve and send", "svg.sent": "Sent to Mrs Martin",
    "svg.p3": "flowka. · Schedule, week 2", "svg.d1": "Mon 11", "svg.d2": "Tue 12", "svg.d3": "Wed 13", "svg.d4": "Thu 14", "svg.d5": "Fri 15", "svg.today": "today",
    "svg.late": "Late delivery, +1 day", "svg.adjusted": "3 tasks moved, schedule approved",
    "svg.sigh": "Sigh…", "svg.sentby": "by email, 6:07 pm",
    "svg.p4": "flowka. · Reminders, January 2027", "svg.inv": "Invoice F-2027-031", "svg.due": "Due: 2 January",
    "svg.overdue": "Overdue", "svg.paid": "Paid", "svg.r1": "9 Jan · polite email", "svg.r2": "17 Jan · SMS reminder", "svg.r3": "19 Jan · payment received", "svg.cal": "January 2027",

    "v.k": "The demo", "v.t": "See Flowka in 90 seconds.",
    "v.p": "An invoice read and filed, an email turned into a quote, a schedule that adjusts, a reminder sent at the right time. Always under your control.",
    "v.ph": "Video in production", "v.ph2": "Available early 2027. In the meantime, book a live demonstration.",
    "v.more": "Coming soon too: the short version (45 s) and a mini video for each feature.",

    "b.k": "What Flowka automates",
    "b.t": "If a task comes back every day or every week, it can run on its own.",
    "b.p": "We start with a single task: the one that takes you the most time. You keep your tools whenever possible.",
    "b1.t": "Reading invoices", "b1.p": "Supplier invoices, delivery notes, receipts: read, filed, ready for accounting.",
    "b2.t": "From email to quote", "b2.p": "A request arrives by email or by voice: the quote is prepared, you approve, it goes out.",
    "b3.t": "Scheduling and appointments", "b3.p": "A team schedule that readjusts when something comes up, and automatic reminders.",
    "b4.t": "Payment reminders", "b4.p": "Reminders go out at the right time, in the right tone. Every Monday you see who owes what.",

    "pr.k": "Why trust us",
    "pr.t": "A method proven with manufacturers, adapted to small businesses.",
    "pr.1": "years deploying planning tools", "pr.2": "proofs of concept delivered to manufacturers",
    "pr.3": "industries: pharma, automotive, aerospace…", "pr.4": "users trained on 4 continents",
    "pr.n": "Feedback from our first clients will appear here.",

    "a.k": "The approach", "a.t": "Four steps, a clear timeline.",
    "a1.t": "Diagnostic", "a1.p": "By video call or at your place. We find the repetitive task that costs you the most time.",
    "a2.t": "Written goal", "a2.p": "A measurable result and a fixed price, in writing, before we start.",
    "a3.t": "Setup", "a3.p": "Within days. I handle everything: no server or software for you to manage.",
    "a4.t": "Payment at D+30", "a4.p": "After we check together the goal set at the start. Then a simple monthly subscription.",

    "t.k": "Pricing", "t.t": "Clear prices, stated before we start.",
    "t0.tag": "To get started", "t0.t": "Diagnostic", "t0.a": "By appointment",
    "t0.1": "A review of your repetitive tasks", "t0.2": "A first task chosen together", "t0.3": "A measurable goal and a fixed price", "t0.4": "No commitment",
    "t1.tag": "Most popular", "t1.t": "Essential", "t.ht1": "excl. VAT, one-off", "t.hm": "excl. VAT / month", "t.ht": "excl. VAT",
    "t1.1": "One task automated end to end", "t1.2": "Payment at D+30, after checking the goal", "t1.3": "Hosting, support and adjustments included", "t1.4": "Accounts and data in your name",
    "t2.tag": "Several automations", "t2.t": "Pilot",
    "t2.1": "Several connected tasks: from email to quote, to invoice, to reminder", "t2.2": "Custom demo before signing", "t2.3": "50% at kickoff, 50% on approval", "t2.4": "Close follow-up and improvements included",
    "t.fine": "Prices exclude VAT. 6-month commitment on the subscription, then no commitment. Any licences are in your name.",

    "f.k": "The founder",
    "f.q": "“Large companies have whole teams to automate their admin work. Small businesses do it in the evening. Flowka exists to change that.”",
    "f.p1": "<strong>Hamza Salami</strong>, solution architect, APICS CPIM certified, based in Marseille. Over six years at Dassault Systèmes deploying planning tools for manufacturers. He also works as a consultant for Visiativ on industrial software projects.",
    "f.p2": "At Flowka, you talk directly to the person who builds your solution.",
    "f.link": "See the full background",

    "q.k": "Questions", "q.t": "What we get asked most.",
    "q1.q": "Do I need to change software?", "q1.a": "No. We start from what you already use: your email, your invoicing software, your calendar. We only add what's missing.",
    "q2.q": "Does the AI act on its own?", "q2.a": "It reads, understands the context and prepares, within limits you set. Sensitive actions, like sending a quote or an invoice, wait for your approval.",
    "q3.q": "Where is my data?", "q3.a": "In accounts in your name whenever possible. It is only used to run your tools. If you stop, you keep everything.",
    "q4.q": "How is the goal checked?", "q4.a": "It is written down before we start, with a simple number to measure. At D+30 we review the result together, then the setup is invoiced.",
    "q5.q": "How long until we start?", "q5.a": "Usually a few days to two weeks after the diagnostic, depending on the task.",

    "c.t": "No more repetitive work. No more wasted time.", "c.big": "Let's talk.",
    "c.call": "Call", "c.callnote": "Monday to Friday",
    "foot.c": "Salami Consulting, Marseille", "foot.legal": "Legal notice", "foot.cv": "Background",

    "ml.t": "Legal notice", "ml.back": "Back to home",
    "ml.h1": "Publisher", "ml.h2": "Hosting", "ml.h3": "Personal data", "ml.h4": "Intellectual property",
    "ml.p1": "Flowka is a brand of Salami Consulting, sole proprietorship of Hamza Salami.<br>SIRET: 924 914 757 00035<br>Address: <span class=\"todo\">[TO COMPLETE: registered address]</span><br>Phone: 06 30 87 01 17<br>Publication director: Hamza Salami",
    "ml.p2": "<span class=\"todo\">[TO CONFIRM at launch: GitHub Pages (GitHub, Inc.) or Cloudflare Pages (Cloudflare, Inc.)]</span>",
    "ml.p3": "This site sets no tracking or advertising cookies and has no form. Appointments are handled by Calendly and WhatsApp conversations by WhatsApp, under their own privacy policies. For any question about your data, contact Hamza Salami at 06 30 87 01 17.",
    "ml.p4": "The texts, drawings and graphic elements of this site belong to Salami Consulting unless stated otherwise. Reproduction without permission is prohibited."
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
