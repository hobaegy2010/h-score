
const matchesList = document.getElementById("matchesList");
const leaguesList = document.getElementById("leaguesList");
const playerContainer = document.getElementById("playerContainer");

let currentFilter = "all";
let currentLeague = "all";

function renderMatches() {
  const matches = window.HSCORE_DATA.matches || [];

  const filtered = matches.filter(match => {
    const statusMatch =
      currentFilter === "all" || match.status === currentFilter;

    const selected = window.HSCORE_DATA.leagues.find(
      league => league.id === currentLeague
    );

    const matchLeague =
      match.leagueId || match.league_id || match.league || "";

    const leagueMatch =
      currentLeague === "all" ||
      String(matchLeague) === currentLeague ||
      String(matchLeague) === String(selected?.name || "");

    return statusMatch && leagueMatch;
  });

  if (!filtered.length) {
    matchesList.innerHTML = `
      <div class="match-card">
        <p>لا توجد مباريات متاحة حالياً في هذا الدوري</p>
      </div>`;
    return;
  }

  matchesList.innerHTML = filtered.map(match => `
    <div class="match-card">
      <div class="teams">
        <span>${match.home}</span>
        <span class="score">${match.score || "VS"}</span>
        <span>${match.away}</span>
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

function renderLeagues() {
  const leagues = window.HSCORE_DATA.leagues || [];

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

leaguesList.addEventListener("click", event => {
  const card = event.target.closest("[data-league]");
  if (!card) return;

  currentLeague = card.dataset.league;

  renderLeagues();
  renderMatches();
});

leaguesList.addEventListener("keydown", event => {
  if (event.key === "Enter" || event.key === " ") {
    const card = event.target.closest("[data-league]");
    if (!card) return;

    event.preventDefault();
    currentLeague = card.dataset.league;

    renderLeagues();
    renderMatches();
  }
});

function watchMatch(id) {
  const match = window.HSCORE_DATA.matches.find(
    m => String(m.id) === String(id)
  );

  if (!match) return;

  playerContainer.innerHTML =
    "<p>لا يوجد رابط بث مضاف لهذه المباراة.</p>";

  document.getElementById("playerSection")
    .scrollIntoView({ behavior: "smooth" });
}

matchesList.addEventListener("click", event => {
  const button = event.target.closest("[data-watch]");
  if (button) watchMatch(button.dataset.watch);
});

document.querySelectorAll("[data-filter]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-filter]").forEach(b =>
      b.classList.remove("active")
    );

    button.classList.add("active");
    currentFilter = button.dataset.filter;
    renderMatches();
  });
});

document.querySelectorAll("[data-page]").forEach(button => {
  button.addEventListener("click", () => {
    const page = button.dataset.page;

    const sections = {
      home: document.querySelector(".hero"),
      matches: document.querySelector(".section"),
      leagues: leaguesList.closest(".section")
    };

    if (!sections[page]) return;

    document.querySelectorAll("[data-page]").forEach(b =>
      b.classList.remove("active")
    );

    button.classList.add("active");

    sections[page].scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
});

const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    const isLight = document.body.classList.contains("light-mode");

    themeBtn.textContent = isLight ? "🌙" : "☀";

    localStorage.setItem(
      "hscore-theme",
      isLight ? "light" : "dark"
    );
  });

  if (localStorage.getItem("hscore-theme") === "light") {
    document.body.classList.add("light-mode");
    themeBtn.textContent = "🌙";
  }
}

renderLeagues();
renderMatches();
