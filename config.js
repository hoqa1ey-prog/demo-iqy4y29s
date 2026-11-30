// Placeholders: replace before any real use.
var SITE = {
  firm: "اسم المكتب (نموذج)",
  licence: "رقم الترخيص: [يُدخل لاحقًا]",
  licenceDate: "تاريخ الترخيص: [يُدخل لاحقًا]",
  city: "[المدينة]",
  phone: "+966XXXXXXXXX",
  whatsapp: "966XXXXXXXXX",
  email: "info@example.com"
};
document.addEventListener("DOMContentLoaded", function(){
  document.querySelectorAll("[data-site]").forEach(function(e){ e.textContent = SITE[e.dataset.site]; });
  document.querySelectorAll("[data-tel]").forEach(function(e){ e.href = "tel:" + SITE.phone; });
  document.querySelectorAll("[data-wa]").forEach(function(e){ e.href = "https://wa.me/" + SITE.whatsapp; });
  document.querySelectorAll("[data-mail]").forEach(function(e){ e.href = "mailto:" + SITE.email; });
});
