(() => {
  const filters = [...document.querySelectorAll(".filter")];
  const cards = [...document.querySelectorAll(".material-card")];
  const search = document.querySelector("#catalog-search");
  const empty = document.querySelector("#no-results");
  const clear = document.querySelector("#clear-search");
  let active = "todos";

  function applyFilters() {
    const query = search.value.trim().toLocaleLowerCase("pt-BR");
    let visible = 0;
    for (const card of cards) {
      const categoryMatch = active === "todos" || card.dataset.category === active;
      const searchMatch = !query || `${card.dataset.search} ${card.innerText}`.toLocaleLowerCase("pt-BR").includes(query);
      card.hidden = !(categoryMatch && searchMatch);
      if (!card.hidden) visible++;
    }
    empty.hidden = visible > 0;
  }

  filters.forEach((button) => button.addEventListener("click", () => {
    active = button.dataset.filter;
    filters.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    applyFilters();
  }));
  search.addEventListener("input", applyFilters);
  clear.addEventListener("click", () => {
    active = "todos";
    search.value = "";
    filters.forEach((item) => {
      const selected = item.dataset.filter === "todos";
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    applyFilters();
    search.focus();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
      event.preventDefault();
      search.focus();
    }
  });
})();
