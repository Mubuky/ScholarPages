(function () {
  "use strict";

  const cards = Array.from(document.querySelectorAll(".paper-box[data-paper-tags]"));
  const filterButtons = Array.from(document.querySelectorAll("[data-publication-filter]"));
  const authorBlocks = Array.from(document.querySelectorAll(".paper-authors"));

  if (!cards.length) return;

  const cardTags = (card) => (card.dataset.paperTags || "").split(/\s+/).filter(Boolean);

  function updateAuthorBlock(authors) {
    const toggle = document.querySelector(`[aria-controls="${authors.id}"]`);
    if (!toggle) return;

    const wrap = authors.closest(".paper-authors-wrap");
    const label = toggle.querySelector(".paper-authors-toggle__label");
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    wrap.classList.remove("has-author-toggle");
    authors.classList.remove("is-collapsible", "is-expanded");
    authors.style.removeProperty("--paper-authors-expanded-height");

    const lineHeight = Number.parseFloat(window.getComputedStyle(authors).lineHeight);
    const overflows = authors.scrollHeight > lineHeight + 1;

    if (!overflows) {
      toggle.setAttribute("aria-expanded", "false");
      if (label) label.textContent = "Show all authors";
      toggle.hidden = true;
      return;
    }

    wrap.classList.add("has-author-toggle");
    authors.classList.add("is-collapsible");
    authors.classList.toggle("is-expanded", expanded);
    authors.style.setProperty("--paper-authors-expanded-height", `${authors.scrollHeight}px`);
    if (label) label.textContent = expanded ? "Hide authors" : "Show all authors";
    toggle.hidden = false;
  }

  function setFilter(filter) {
    let visibleCount = 0;

    cards.forEach((card) => {
      const visible = filter === "all" || cardTags(card).includes(filter);
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    filterButtons.forEach((button) => {
      const active = button.dataset.publicationFilter === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    const status = document.getElementById("publication-filter-status");
    if (status) status.textContent = `${visibleCount} publication${visibleCount === 1 ? "" : "s"} shown`;

    window.requestAnimationFrame(() => {
      authorBlocks
        .filter((authors) => !authors.closest(".paper-box").hidden)
        .forEach(updateAuthorBlock);
    });
  }

  filterButtons.forEach((button) => {
    const filter = button.dataset.publicationFilter;
    const count = filter === "all"
      ? cards.length
      : cards.filter((card) => cardTags(card).includes(filter)).length;
    const countElement = button.querySelector(".publication-filter__count");

    if (countElement) countElement.textContent = String(count);
    button.addEventListener("click", () => setFilter(filter));
  });

  authorBlocks.forEach((authors) => {
    const toggle = document.querySelector(`[aria-controls="${authors.id}"]`);
    if (!toggle) return;

    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      authors.style.setProperty("--paper-authors-expanded-height", `${authors.scrollHeight}px`);
      toggle.setAttribute("aria-expanded", String(!expanded));
      authors.classList.toggle("is-expanded", !expanded);
      toggle.querySelector(".paper-authors-toggle__label").textContent = expanded
        ? "Show all authors"
        : "Hide authors";
    });
  });

  let resizeFrame;
  window.addEventListener("resize", () => {
    window.cancelAnimationFrame(resizeFrame);
    resizeFrame = window.requestAnimationFrame(() => authorBlocks.forEach(updateAuthorBlock));
  }, { passive: true });

  if (document.fonts) document.fonts.ready.then(() => authorBlocks.forEach(updateAuthorBlock));

  authorBlocks.forEach(updateAuthorBlock);
  setFilter("all");
}());
