/* Solution de ∂ₜu = Δu dans le plan, dessinée sur une fenêtre carrée. */
(function () {
  "use strict";

  const plot = document.querySelector("[data-heat]");
  if (!plot) return;

  const surface = plot.querySelector("[data-surface]");
  const guides = plot.querySelector("[data-guides]");
  const range = plot.querySelector("input");
  const button = plot.querySelector(".play");
  const time = plot.querySelector("output");
  const help = plot.querySelector(".heat-help");
  const explanation = document.getElementById("heat-explanation");

  function showExplanation(open) {
    explanation.hidden = !open;
    help.setAttribute("aria-expanded", String(open));
    if (open) explanation.querySelector("p").scrollIntoView({ block: "nearest" });
  }

  help.addEventListener("click", () => showExplanation(explanation.hidden));
  plot.addEventListener("keydown", event => {
    if (event.key === "Escape" && !explanation.hidden) {
      showExplanation(false);
      help.focus();
    }
  });

  // Centre, hauteur et largeur initiale de chaque gaussienne.
  const peaks = [
    [0.30, 0.60, 1, 0.059],
    [0.78, 0.41, 0.62, 0.049],
    [0.36, 0.18, -0.29, 0.037],
    [0.74, 0.84, -0.25, 0.044]
  ];

  // Réutiliser les mêmes chemins SVG pendant toute l’animation.
  const size = 48;
  function path(style) {
    const node = document.createElementNS("http://www.w3.org/2000/svg", "path");
    if (style) node.setAttribute("class", style);
    surface.append(node);
    return node;
  }

  const bands = Array.from({ length: size + 1 }, (_, index) => ({
    mask: index ? path("mask") : null,
    ribs: index ? path("rib") : null,
    edge: path(size - index === 19 ? "slice" : null)
  }));

  function draw(t) {
    // Pour exp(-r²/a), la largeur devient a + 4t et la masse est conservée.
    // Le côté du carré vaut 4, les coordonnées sont normalisées sur [0, 1].
    const spread = 4 * t / 16;
    const terms = peaks.map(([x, y, h, a]) => [x, y, h * a / (a + spread), a + spread]);
    function project(x, y) {
      let u = 0;
      for (const [cx, cy, height, width] of terms) {
        u += height * Math.exp(-((x - cx)**2 + (y - cy)**2) / width);
      }
      const left = 32 + 301*x + 181*y;
      const top = 215 + 87*x - 98*y - 155*u;
      return left.toFixed(1) + "," + top.toFixed(1);
    }

    const corners = ["M32 256L" + project(0, 0), "M333 343L" + project(1, 0), "M514 245L" + project(1, 1)];
    guides.setAttribute("d", corners.join(""));

    // Chaque bande masque ce qui se trouve derrière elle.
    let back;
    for (let j = size; j >= 0; j--) {
      const band = bands[size - j];
      const row = [];
      const ribs = [];
      for (let i = 0; i <= 2 * size; i++) {
        const point = project(i / (2 * size), j / size);
        row.push(point);
        if (back && i % 2 === 0) ribs.push("M" + back[i] + "L" + point);
      }
      const edge = "M" + row.join("L");
      if (back) {
        band.mask.setAttribute("d", edge + "L" + back.reverse().join("L") + "Z");
        band.ribs.setAttribute("d", ribs.join(""));
      }
      band.edge.setAttribute("d", edge);
      back = row;
    }
    time.textContent = "t = " + t.toFixed(2).replace(".", ",");
    range.setAttribute("aria-valuetext", time.textContent);
  }

  let frame = null;
  let last = 0;
  let position = 0;

  function stop() {
    cancelAnimationFrame(frame);
    frame = null;
    button.dataset.playing = "false";
    button.setAttribute("aria-label", "Animer la diffusion de la chaleur");
  }

  function tick(now) {
    if (now - last >= 1000 / 30) {
      position = Math.min(1, position + (now - last) / 8500);
      last = now;
      range.value = position;
      draw(position);
    }
    if (position === 1) stop();
    else frame = requestAnimationFrame(tick);
  }

  button.addEventListener("click", () => {
    if (frame !== null) return stop();
    position = Number(range.value);
    if (position >= 1) position = 0;
    last = performance.now();
    button.dataset.playing = "true";
    button.setAttribute("aria-label", "Mettre l’animation en pause");
    frame = requestAnimationFrame(tick);
  });

  range.addEventListener("input", () => {
    stop();
    draw(Number(range.value));
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
  });

  draw(Number(range.value));
})();
