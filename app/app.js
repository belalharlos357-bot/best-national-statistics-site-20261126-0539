// Japan in Figures — state, hash router and event wiring. One job: read the
// hash, render the matching page from views.js, and wire the controls on it.
// No network calls anywhere; state lives in memory and resets on reload.

import {
  renderOverview, renderPopulation, renderEconomy, renderHealth,
  renderRegions, renderAbout,
} from "./views.js";

const ROUTES = {
  "": { title: "Overview", render: () => renderOverview() },
  "/": { title: "Overview", render: () => renderOverview() },
  "/population": { title: "Population", render: () => renderPopulation(ui) },
  "/economy": { title: "Economy", render: () => renderEconomy() },
  "/health": { title: "Health & Education", render: () => renderHealth() },
  "/regions": { title: "Regions", render: () => renderRegions(ui) },
  "/about": { title: "About the data", render: () => renderAbout() },
};

// UI state for the interactive controls. Kept in memory only.
const ui = {
  popTab: "total",
  regionQuery: "",
  regionFilter: "All",
  regionSort: { key: "pop", dir: -1 },
};

const page = document.getElementById("page");
const navLinks = [...document.querySelectorAll("nav a")];

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, "") || "/";
  return ROUTES[hash] ? hash : "/";
}

function render() {
  const route = currentRoute();
  page.innerHTML = ROUTES[route].render();
  document.title = `Japan in Figures — ${ROUTES[route].title}`;
  navLinks.forEach((a) => {
    const href = a.getAttribute("href").replace(/^#/, "") || "/";
    a.classList.toggle("active", href === route || (href === "/" && route === ""));
  });
  wirePage(route);
  window.scrollTo(0, 0);
}

function wirePage(route) {
  // Population tabs.
  page.querySelectorAll("[data-pop-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      ui.popTab = btn.getAttribute("data-pop-tab");
      render();
    });
  });
  // Region filter chips.
  page.querySelectorAll("[data-region]").forEach((btn) => {
    btn.addEventListener("click", () => {
      ui.regionFilter = btn.getAttribute("data-region");
      render();
    });
  });
  // Prefecture search: re-render on input, keep the caret at the end.
  const search = document.getElementById("region-search");
  if (search) {
    search.addEventListener("input", () => {
      ui.regionQuery = search.value;
      const pos = search.selectionStart;
      render();
      const again = document.getElementById("region-search");
      if (again) {
        again.focus();
        again.setSelectionRange(pos, pos);
      }
    });
  }
  // Sortable table headers.
  page.querySelectorAll("[data-sort]").forEach((th) => {
    th.addEventListener("click", () => {
      const key = th.getAttribute("data-sort");
      if (ui.regionSort.key === key) {
        ui.regionSort.dir *= -1;
      } else {
        ui.regionSort = { key, dir: key === "name" || key === "region" ? 1 : -1 };
      }
      render();
    });
  });
}

window.addEventListener("hashchange", render);
render();
