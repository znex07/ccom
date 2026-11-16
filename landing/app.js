const ISSUES = {
  "15": {
    eyebrow: "Archival Baseline · Published Edition",
    title: "Culture Crash Comics Issue #15",
    lead: "The landmark 42-page final print issue that closed an era of Philippine manga-inspired anthologies—now digitized as the continuity canon for Issue #16.",
    pages: "42 Pages",
    coverPrice: "Php 100",
    status: "Digitized Canon"
  },
  "16": {
    eyebrow: "Revival Edition · AI-Assisted Studio",
    title: "Culture Crash Comics Issue #16",
    lead: "Continuing the legacy of Philippine comic storytelling from Issue #15—bringing back Pasig, Cat's Trail, One Day Isang Diwa, and Kubori Kikiam.",
    pages: "48 Pages (Planned)",
    coverPrice: "Php 100",
    status: "Cover Proof Ready"
  }
};

const SERIES = {
  pasig: {
    title: "Pasig",
    creators: "Melvin Calingo (Taga-Ilog) · Flats: Jon Zamar",
    premise: "Gritty post-apocalyptic cyberpunk set across flooded Metro Manila districts, following bounty hunters Dante and Mina Cruz.",
    issue15: "Chapter 15 (\"Paalam Kaibigan\") ended on an emotional turning point that reshaped Dante and Mina's alliance.",
    issue16: "Chapter 16 picks up amid tangled flyovers and neon-amber smog as underground syndicates close in.",
    swatches: ["#c2411a", "#7c5c3e", "#2c302e", "#e5b869"]
  },
  cats: {
    title: "Cat's Trail",
    creators: "Elmer Damaso (Memer)",
    premise: "High-energy fantasy-steampunk adventure starring rogue cat-burglar Airee Collette, Polaris, the Butler, and Sheriff Poppy.",
    issue15: "Airee pulled off a high-stakes skyship escapade while Sheriff Poppy tightened the chase.",
    issue16: "A new clockwork vault heist across tropical-European airship docks with upgraded gadgetry.",
    swatches: ["#b47b38", "#3d5a73", "#d8c39e", "#1e2229"]
  },
  odid: {
    title: "One Day, Isang Diwa",
    creators: "Jescie James Palabay (J.C. Palabay)",
    premise: "High-school coming-of-age comedy weaving Filipino mythical creatures (diwata, kapre) into everyday campus life.",
    issue15: "Closed a major school-semester arc balancing teenage romance with supernatural mischief.",
    issue16: "A fresh semester brings new folklore spirits into suburban Manila alleys and campus corridors.",
    swatches: ["#5b8fb9", "#f2c14e", "#e88d9c", "#f5efe6"]
  },
  kikiam: {
    title: "Kubori Kikiam",
    creators: "Michael David (M.A. David)",
    premise: "Irreverent 4-koma gag strip starring Filipino street-food icons Kikiam, Fishball, and Squidball.",
    issue15: "Delivered rapid-fire pop-culture satire and studio meta-humor.",
    issue16: "Returns with sharp commentary on modern fandom, conventions, and the Issue #16 revival itself.",
    swatches: ["#d97724", "#e3b23c", "#423e37", "#f4ecd8"]
  }
};

function initIssueSwitcher() {
  const tabs = document.querySelectorAll(".switcher-tab");
  const eyebrowEl = document.getElementById("hero-eyebrow");
  const titleEl = document.getElementById("hero-title");
  const leadEl = document.getElementById("hero-lead");
  const pagesEl = document.getElementById("meta-pages");
  const priceEl = document.getElementById("meta-price");
  const statusEl = document.getElementById("meta-status");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const id = tab.dataset.issue;
      const data = ISSUES[id];
      if (!data) return;

      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      eyebrowEl.textContent = data.eyebrow;
      titleEl.textContent = data.title;
      leadEl.textContent = data.lead;
      pagesEl.textContent = data.pages;
      priceEl.textContent = data.coverPrice;
      statusEl.textContent = data.status;
    });
  });
}

function initSeriesExplorer() {
  const buttons = document.querySelectorAll(".series-btn");
  const titleEl = document.getElementById("series-title");
  const creatorsEl = document.getElementById("series-creators");
  const premiseEl = document.getElementById("series-premise");
  const i15El = document.getElementById("series-i15");
  const i16El = document.getElementById("series-i16");
  const swatchesEl = document.getElementById("series-swatches");

  function renderSeries(key) {
    const s = SERIES[key];
    if (!s) return;

    titleEl.textContent = s.title;
    creatorsEl.textContent = s.creators;
    premiseEl.textContent = s.premise;
    i15El.textContent = s.issue15;
    i16El.textContent = s.issue16;
    swatchesEl.innerHTML = s.swatches
      .map((hex) => `<span class="swatch" style="background:${hex}" title="${hex}"></span>`)
      .join("");
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderSeries(btn.dataset.series);
    });
  });

  renderSeries("pasig");
}

function initRoadmap() {
  const cards = document.querySelectorAll(".phase-card");
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      cards.forEach((c) => c.classList.remove("active"));
      card.classList.add("active");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initIssueSwitcher();
  initSeriesExplorer();
  initRoadmap();
});
