(function () {
  function applyWhatsAppLinks() {
    if (!window.KUJANG || typeof window.KUJANG.waUrl !== "function") return;
    var url = window.KUJANG.waUrl();
    document.querySelectorAll("[data-wa]").forEach(function (el) {
      el.setAttribute("href", url);
    });
  }

  function setLang(lang) {
    var next = lang === "en" ? "en" : "id";
    document.documentElement.lang = next;
    document.querySelectorAll(".lang-toggle [data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === next));
    });
    try {
      localStorage.setItem("kujang-lang", next);
    } catch (e) {}
  }

  applyWhatsAppLinks();

  var stored = null;
  try {
    stored = localStorage.getItem("kujang-lang");
  } catch (e) {}
  if (stored === "en" || stored === "id") setLang(stored);

  document.querySelectorAll(".lang-toggle [data-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLang(btn.getAttribute("data-lang"));
    });
  });
})();
