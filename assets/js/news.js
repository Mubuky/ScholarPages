(function () {
  "use strict";

  const list = document.getElementById("news-list");
  const toggle = document.querySelector("[data-news-toggle]");

  if (!list || !toggle) return;

  const label = toggle.querySelector(".news-toggle__label");
  const items = Array.from(list.querySelectorAll(":scope > .news-item"));
  const limit = Math.max(1, Number.parseInt(list.dataset.newsLimit, 10) || 3);
  const extraItems = items.slice(limit);
  const lastVisibleItem = items[Math.min(limit, items.length) - 1];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!extraItems.length || !lastVisibleItem) return;

  function getCollapsedHeight() {
    const listTop = list.getBoundingClientRect().top;
    return Math.ceil(lastVisibleItem.getBoundingClientRect().bottom - listTop);
  }

  function setExtraItemsHidden(hidden) {
    extraItems.forEach((item) => {
      item.toggleAttribute("inert", hidden);
      if (hidden) item.setAttribute("aria-hidden", "true");
      else item.removeAttribute("aria-hidden");
    });
  }

  function setExpanded(expanded) {
    const currentHeight = list.getBoundingClientRect().height;
    list.style.height = `${currentHeight}px`;
    list.getBoundingClientRect();

    toggle.setAttribute("aria-expanded", String(expanded));
    list.classList.toggle("is-expanded", expanded);
    label.textContent = expanded ? "Show less news" : "Show more news";
    setExtraItemsHidden(!expanded);

    const targetHeight = expanded ? list.scrollHeight : getCollapsedHeight();
    if (reduceMotion.matches) {
      list.style.height = expanded ? "auto" : `${targetHeight}px`;
      return;
    }

    window.requestAnimationFrame(() => {
      list.style.height = `${targetHeight}px`;
    });
  }

  toggle.addEventListener("click", () => {
    setExpanded(toggle.getAttribute("aria-expanded") !== "true");
  });

  list.addEventListener("transitionend", (event) => {
    if (event.target === list
        && event.propertyName === "height"
        && toggle.getAttribute("aria-expanded") === "true") {
      list.style.height = "auto";
    }
  });

  function updateCollapsedHeight() {
    if (toggle.getAttribute("aria-expanded") === "false") {
      list.style.height = `${getCollapsedHeight()}px`;
    }
  }

  let resizeFrame;
  window.addEventListener("resize", () => {
    window.cancelAnimationFrame(resizeFrame);
    resizeFrame = window.requestAnimationFrame(updateCollapsedHeight);
  }, { passive: true });

  if (document.fonts) document.fonts.ready.then(updateCollapsedHeight);

  list.style.height = `${getCollapsedHeight()}px`;
  list.classList.add("is-animated");
  setExtraItemsHidden(true);
}());
