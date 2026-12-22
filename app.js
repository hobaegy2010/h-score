
const matchesList = document.getElementById("matchesList");
const leaguesList = document.getElementById("leaguesList");
const playerContainer = document.getElementById("playerContainer");

let currentFilter = "all";
let currentLeague = "all";

const data = window.HSCORE_DATA;

function renderLeagues() {
  leaguesList.innerHTML = `
    <div class="league-card ${currentLeague === "all" ? "active" : ""}"
         data-league="all" role="button" tabindex="0">
      <span>⚽</span>
      <strong>كل الدوريات</strong>
    </div>
    ${data.leagues.map(league => `
      <div class="league-card ${currentLeague === league.id ? "active" : ""}"
           data-league="${league.id}" role="button" tabindex="0">
        <span>${league.icon}</span>
        <strong>${league.name}</strong>
      </div>
    `).join("")}
  `;
}

function renderMatches() {
  const matches = data.matches || [];

  const filtered = matches.filter(match => {
    const statusMatch =
      currentFilter === "all" || match.status === currentFilter;

    const matchLeague =
      match.leagueId || match.league_id || match.league || "";

    const leagueMatch =
      currentLeague === "all" ||
      String(matchLeague) === currentLeague;

    return statusMatch && leagueMatch;
  });

  if (!filtered.length) {
    matchesList.innerHTML = `
      <div class="match-card">
        <p>لا توجد مباريات متاحة حالياً</p>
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

// اختيار الدوري
leaguesList.addEventListener("click", event => {
  const card = event.target.closest(".league-card[data-league]");

  if (!card) return;

  currentLeague = card.dataset.league;

  renderLeagues();
  renderMatches();
});

// دعم الضغط بلوحة المفاتيح
leaguesList.addEventListener("keydown", event => {
  if (event.key !== "Enter" && event.key !== " ") return;

  const card = event.target.closest(".league-card[data-league]");
  if (!card) return;

  event.preventDefault();
  currentLeague = card.dataset.league;

  renderLeagues();
  renderMatches();
});

// مشاهدة المباراة
function watchMatch(id) {
  const match = data.matches.find(
    m => String(m.id) === String(id)
  );

  if (!match) return;

  if (window.HSCORE_PLAYER) {
    window.HSCORE_PLAYER.open(match);
  } else {
    playerContainer.innerHTML =
      "<p>لا يوجد رابط بث مضاف لهذه المباراة.</p>";
  }

  document.getElementById("playerSection")
    .scrollIntoView({ behavior: "smooth" });
}

matchesList.addEventListener("click", event => {
  const button = event.target.closest("[data-watch]");
  if (button) watchMatch(button.dataset.watch);
});

// تصنيف المباريات
document.querySelectorAll("[data-filter]").forEach(button => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;

    document.querySelectorAll("[data-filter]").forEach(item => {
      item.classList.toggle("active", item === button);
    });

    renderMatches();
  });
});

// التنقل بين الصفحات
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
