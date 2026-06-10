(function () {
  var filterBar = document.querySelector(".filter-bar");
  if (!filterBar) return;

  var buttons = filterBar.querySelectorAll(".filter-btn");
  var cards = document.querySelectorAll(".project-card[data-categories]");

  function applyFilter(category) {
    cards.forEach(function (card) {
      var cats = card.getAttribute("data-categories") || "";
      var list = cats.split(/\s+/);
      var show = category === "all" || list.indexOf(category) !== -1;
      card.classList.toggle("is-hidden", !show);
    });

    buttons.forEach(function (btn) {
      var active = btn.getAttribute("data-filter") === category;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyFilter(btn.getAttribute("data-filter"));
    });
  });

  applyFilter("all");
})();
