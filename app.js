
const matchesList = document.getElementById("matchesList");
const leaguesList = document.getElementById("leaguesList");
const playerContainer = document.getElementById("playerContainer");

let currentFilter = "all";

function renderMatches() {
  const matches = window.HSCORE_DATA.matches || [];

  const filtered = matches.filter(match =>
    currentFilter === "all" || match.status === currentFilter
  );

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
      <button class="watch-btn"
        onclick="watchMatch('${match.id}')">
        مشاهدة المباراة
      </button>
    </div>
  `).join("");
}

function renderLeagues() {
  leaguesList.innerHTML = window.HSCORE_DATA.leagues.map(league => `
    <div class="league-card">
      <span>${league.icon}</span>
      <strong>${league.name}</strong>
    </div>
  `).join("");
}

function watchMatch(id) {
  const match = window.HSCORE_DATA.matches.find(m => m.id === id);

  if (!match) return;

  playerContainer.innerHTML = `
    <p>لا يوجد رابط بث مضاف لهذه المباراة.</p>
  `;

  document.getElementById("playerSection")
    .scrollIntoView({behavior:"smooth"});
}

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

document.getElementById("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
});

document.querySelectorAll("[data-page]").forEach(button => {
  button.addEventListener("click", () => {
    const sections = {
      home: document.querySelector(".hero"),
      matches: matchesList,
      leagues: leaguesList
    };

    sections[button.dataset.page]?.scrollIntoView({
      behavior:"smooth"
    });
  });
});

renderMatches();
renderLeagues();

