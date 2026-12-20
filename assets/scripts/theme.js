/* Appliquer le thème avant le premier affichage, y compris sans stockage local. */
(function () {
  const root = document.documentElement;
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  let choice;
  try {
    choice = localStorage.getItem("st-theme");
  } catch {
    // Le navigateur peut interdire le stockage pour les fichiers locaux.
  }

  function apply() {
    const dark = choice === "dark" || (choice !== "light" && system.matches);
    root.dataset.theme = dark ? "dark" : "light";
    document.querySelector('meta[name="theme-color"]').content = dark ? "#111c2a" : "#fbfaf6";
    const button = document.querySelector(".theme-toggle");
    if (button) button.setAttribute("aria-label", dark ? "Activer le mode clair" : "Activer le mode sombre");
  }

  apply();
  system.addEventListener("change", apply);
  document.addEventListener("DOMContentLoaded", () => {
    apply();
    document.querySelector(".theme-toggle")?.addEventListener("click", () => {
      choice = root.dataset.theme === "dark" ? "light" : "dark";
      apply();
      try {
        localStorage.setItem("st-theme", choice);
      } catch {
        // Le choix reste valable pour la page courante.
      }
    });
  });
})();
