/*
 * Flowka - reglages modifiables a un seul endroit.
 * Pour changer le lien de prise de rendez-vous (Calendly), modifier UNIQUEMENT la ligne "rdv" ci-dessous.
 */
window.FLOWKA = {
  rdv: "https://calendly.com/flowka-solutions/booking",
  telephone: "+33630870117",
  whatsappMessage: "Bonjour Hamza, je souhaite un diagnostic offert pour mon entreprise."
};

(function () {
  var c = window.FLOWKA;
  function appliquer() {
    document.querySelectorAll("[data-lien='rdv']").forEach(function (a) {
      a.href = c.rdv; a.target = "_blank"; a.rel = "noopener";
    });
    document.querySelectorAll("[data-lien='whatsapp']").forEach(function (a) {
      a.href = "https://wa.me/" + c.telephone.replace(/\D/g, "") + "?text=" + encodeURIComponent(c.whatsappMessage);
      a.target = "_blank"; a.rel = "noopener";
    });
    var bouton = document.querySelector(".menu-bouton"), nav = document.getElementById("nav");
    if (bouton && nav) bouton.addEventListener("click", function () {
      var ouvert = nav.classList.toggle("ouvert");
      bouton.setAttribute("aria-expanded", ouvert ? "true" : "false");
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", appliquer); else appliquer();
})();
