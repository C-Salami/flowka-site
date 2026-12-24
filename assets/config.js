/*
 * Flowka - reglages modifiables a un seul endroit.
 * rdv      : lien de prise de rendez-vous (Calendly). Tous les boutons "Reserver" l'utilisent.
 * telephone: numero au format international, utilise pour WhatsApp.
 * youtube  : identifiant de la video de demo (ex. "dQw4w9WgXcQ"). Vide = emplacement "Video en preparation".
 */
window.FLOWKA = {
  rdv: "https://calendly.com/flowka-solutions/booking",
  telephone: "+33630870117",
  whatsappMessage: {
    fr: "Bonjour Hamza, je souhaite réserver un diagnostic pour mon entreprise.",
    en: "Hello Hamza, I would like to book a diagnostic for my company."
  },
  youtube: ""
};

(function () {
  var c = window.FLOWKA;
  function liens() {
    var lang = document.documentElement.lang === "en" ? "en" : "fr";
    document.querySelectorAll("[data-lien='rdv']").forEach(function (a) {
      a.href = c.rdv; a.target = "_blank"; a.rel = "noopener";
    });
    document.querySelectorAll("[data-lien='whatsapp']").forEach(function (a) {
      a.href = "https://wa.me/" + c.telephone.replace(/\D/g, "") + "?text=" + encodeURIComponent(c.whatsappMessage[lang]);
      a.target = "_blank"; a.rel = "noopener";
    });
  }
  function video() {
    var box = document.getElementById("video");
    if (!box || !c.youtube) return;
    box.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(c.youtube) +
      '?rel=0" title="Flowka, démonstration" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>';
  }
  function go() { liens(); video(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
  document.addEventListener("flowka:lang", liens);
})();
