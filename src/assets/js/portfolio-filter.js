/* Accessible year filtering for the portfolio page. */
(function () {
  "use strict";

  const grid = document.getElementById("portfolio-grid");
  if (!grid) return;

  const cards = [...grid.querySelectorAll(".portfolio-card")];
  const buttons = [...document.querySelectorAll("[data-year-filter]")];
  const count = document.getElementById("portfolio-result-count");
  const empty = document.getElementById("portfolio-no-results");

  function applyFilter(year) {
    let visible = 0;
    cards.forEach((card) => {
      const show = year === "all" || card.dataset.year === year;
      card.hidden = !show;
      if (show) visible += 1;
    });

    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.yearFilter === year));
    });

    count.textContent = visible + (visible === 1 ? " project" : " projects");
    empty.hidden = visible !== 0;
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => applyFilter(button.dataset.yearFilter));
  });
})();
