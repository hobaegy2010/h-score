
const matchesList = document.getElementById("matchesList");
const leaguesList = document.getElementById("leaguesList");
const playerContainer = document.getElementById("playerContainer");

let currentFilter = "all";
let currentLeague = "all";

const data = window.HSCORE_DATA;

function renderLeagues() {
  const leagues = data.leagues || [];

  leaguesList.innerHTML = `
    <div class="league-card ${currentLeague === "all" ? "active" : ""}"
         data-league="all">
      <span>⚽</span>
      <strong>كل الدوريات</strong>
    </div>
    ${leagues.map(league => `
      <div class="league-card ${currentLeague === league.id ? "active" : ""}"
           data-league="${league.id}">
        <span>${league.icon}</span>
        <strong>${league.name.ar || league.name}</strong>
      </div>
    `).join("")}
  `;
}

function renderMatches() {
  const matches = data.matches || [];

  const filtered = matches.filter(match => {
    const status = currentFilter === "all" ||
                   match.status === currentFilter;

    const league = currentLeague === "all" ||
      String(match.leagueId || match.league_id || match.league) ===
      String(currentLeague);

    return status && league;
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
        <span>${match.home}</span>
        <span class="score">${match.score || "VS"}</span>
        <span>${match.away}</span>
      </div>
      <div class="match-info">
        ${match.league || ""} · ${match.time || ""}
      </div>
    </div>
  `).join("");
}

leaguesList.addEventListener("click", event => {
  const card = event.target.closest("[data-league]");
  if (!card) return;

  currentLeague = card.dataset.league;

  renderLeagues();
  renderMatches();
});

document.querySelectorAll("[data-filter]").forEach(button => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;

    document.querySelectorAll("[data-filter]").forEach(item => {
      item.classList.toggle("active", item === button);
    });

    renderMatches();
  });
});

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

const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    const light = document.body.classList.contains("light-mode");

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
