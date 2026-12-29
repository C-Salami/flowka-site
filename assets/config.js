/*
 * Flowka - reglages modifiables a un seul endroit.
 * rdv      : lien de prise de rendez-vous (Calendly). Tous les boutons "Reserver" l'utilisent.
 * telephone: numero au format international, utilise pour WhatsApp.
 * email    : adresse de contact (boutons e-mail et pied de page).
 * video    : fichier de la video de demo. Pour la remplacer, deposer le nouveau fichier
 *            dans assets/video/ et changer ce nom (affiche : assets/video/poster.jpg).
 */
window.FLOWKA = {
  rdv: "https://calendly.com/flowka-solutions/booking",
  telephone: "+33630870117",
  whatsappMessage: {
    fr: "Bonjour Hamza, je souhaite réserver un diagnostic pour mon entreprise.",
    en: "Hello Hamza, I would like to book a diagnostic for my company."
  },
  email: "consulting.salami@gmail.com",
  // reseaux : mettre l'adresse de chaque page quand elle existe (vide = icone sans lien)
  reseaux: { youtube: "", instagram: "", linkedin: "", maps: "" },
  video: "assets/video/flowka-demo.mp4"
};

(function () {
  var c = window.FLOWKA;
  function liens() {
    var lang = document.documentElement.lang === "en" ? "en" : "fr";
    document.querySelectorAll("[data-lien='email']").forEach(function (a) {
      a.href = "mailto:" + c.email;
      if (a.hasAttribute("data-lien-texte")) a.textContent = c.email;
    });
    document.querySelectorAll("[data-bientot]").forEach(function (a) {
      var u = c.reseaux && c.reseaux[a.getAttribute("data-bientot")];
      if (u) { a.href = u; a.target = "_blank"; a.rel = "noopener"; a.classList.remove("soon"); }
      else { a.classList.add("soon"); a.onclick = function (e) { e.preventDefault(); }; }
    });
    var vb = document.querySelector(".vplay");
    if (vb) vb.setAttribute("aria-label", lang === "en" ? "Play the video" : "Lire la vidéo");
    document.querySelectorAll("[data-lien='rdv']").forEach(function (a) {
      a.href = c.rdv; a.target = "_blank"; a.rel = "noopener";
    });
    document.querySelectorAll("[data-lien='whatsapp']").forEach(function (a) {
      a.href = "https://wa.me/" + c.telephone.replace(/\D/g, "") + "?text=" + encodeURIComponent(c.whatsappMessage[lang]);
      a.target = "_blank"; a.rel = "noopener";
    });
  }
  function video() {
    var box = document.getElementById("video"), btn = box && box.querySelector(".vplay");
    if (!btn || !c.video) return;
    btn.addEventListener("click", function () {
      var v = document.createElement("video");
      v.src = c.video; v.controls = true; v.autoplay = true; v.playsInline = true;
      v.poster = "assets/video/poster.jpg";
      v.setAttribute("title", "Flowka");
      box.innerHTML = ""; box.appendChild(v);
      var p = v.play(); if (p && p.catch) p.catch(function () {});
    });
  }
  function go() { liens(); video(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
  document.addEventListener("flowka:lang", liens);
})();
