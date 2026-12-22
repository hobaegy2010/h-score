"use strict";

const matchesList = document.getElementById("matchesList");
const leaguesList = document.getElementById("leaguesList");
const playerContainer = document.getElementById("playerContainer");

const data = window.HSCORE_DATA;

let currentFilter = "all";
let currentLeague = "all";

if (!data || !matchesList || !leaguesList) {
  console.error("H SCORE: Missing required elements or data.");
} else {

// عرض الدوريات
function renderLeagues() {
  const leagues = data.leagues || [];

  leaguesList.innerHTML = `
    <div class="league-card ${currentLeague === "all" ? "active" : ""}"
         data-league="all" role="button" tabindex="0">
      <span>⚽</span>
      <strong>كل الدوريات</strong>
    </div>
    ${leagues.map(league => `
      <div class="league-card ${currentLeague === league.id ? "active" : ""}"
           data-league="${league.id}" role="button" tabindex="0">
        <span>${league.icon}</span>
        <strong>${league.name}</strong>
      </div>
    `).join("")}
  `;
}

// اختيار الدوري
function selectLeague(id) {
  currentLeague = id;
  renderLeagues();
  renderMatches();
}

leaguesList.addEventListener("click", function(event) {
  const card = event.target.closest("[data-league]");
  if (!card || !leaguesList.contains(card)) return;

  selectLeague(card.dataset.league);
});

leaguesList.addEventListener("keydown", function(event) {
  if (event.key !== "Enter" && event.key !== " ") return;

  const card = event.target.closest("[data-league]");
  if (!card) return;

  event.preventDefault();
  selectLeague(card.dataset.league);
});

// عرض المباريات
function renderMatches() {
  const matches = data.matches || [];

  const filtered = matches.filter(match => {
    const statusMatch =
      currentFilter === "all" ||
      match.status === currentFilter;

    const league = data.leagues.find(
      item => item.id === currentLeague
    );

    const matchLeague =
      match.leagueId ||
      match.league_id ||
      match.league ||
      "";

    const leagueMatch =
      currentLeague === "all" ||
      String(matchLeague) === String(currentLeague) ||
      String(matchLeague) === String(league?.name || "");

    return statusMatch && leagueMatch;
  });

  if (!filtered.length) {
    matchesList.innerHTML = `
      <div class="match-card">
        <p>لا توجد مباريات متاحة حالياً</p>
      </div>
    `;
    return;
  }

  matchesList.innerHTML = filtered.map(match => `
    <div class="match-card">
      <div class="teams">
        <span>${match.home || ""}</span>
        <span class="score">${match.score || "VS"}</span>
        <span>${match.away || ""}</span>
      </div>
      <div class="match-info">
        ${match.league || ""} · ${match.time || ""}
      </div>
      <button class="watch-btn" data-watch="${match.id}">
        مشاهدة المباراة
      </button>
    </div>
  `).join("");
}

// مشاهدة المباراة
function watchMatch(id) {
  const match = data.matches.find(
    item => String(item.id) === String(id)
  );

  if (!match) return;

  if (playerContainer) {
    playerContainer.innerHTML =
      "<p>لا يوجد رابط بث مضاف لهذه المباراة.</p>";
  }

  document.getElementById("playerSection")
    ?.scrollIntoView({ behavior: "smooth" });
}

matchesList.addEventListener("click", event => {
  const button = event.target.closest("[data-watch]");
  if (button) watchMatch(button.dataset.watch);
});

// فلاتر المباريات
document.querySelectorAll("[data-filter]").forEach(button => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;

    document.querySelectorAll("[data-filter]").forEach(item => {
      item.classList.toggle("active", item === button);
    });

    renderMatches();
  });
});

// التنقل
document.querySelectorAll("[data-page]").forEach(button => {
  button.addEventListener("click", () => {
    const sections = {
      home: document.querySelector(".hero"),
      matches: matchesList.closest(".section"),
      leagues: leaguesList.closest(".section")
    };

    const section = sections[button.dataset.page];
    if (!section) return;

    document.querySelectorAll("[data-page]").forEach(item => {
      item.classList.toggle("active", item === button);
    });

    section.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
});

// الوضع الليلي والنهاري
const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    const light =
      document.body.classList.contains("light-mode");

    themeBtn.textContent = light ? "🌙" : "☀";

    localStorage.setItem(
      "hscore-theme",
      light ? "light" : "dark"
    );
  });

  if (localStorage.getItem("hscore-theme") === "light") {
    document.body.classList.add("light-mode");
    themeBtn.textContent = "🌙";
  }
}

renderLeagues();
renderMatches();

}
