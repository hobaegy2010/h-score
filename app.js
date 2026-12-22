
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

  playerContainer.innerHTML =
    "<p>لا يوجد رابط بث مضاف لهذه المباراة.</p>";

  document.getElementById("playerSection")
    .scrollIntoView({ behavior: "smooth" });
}

matchesList.addEventListener("click", event => {
  const button = event.target.closest("[data-watch]");
  if (button) watchMatch(button.dataset.watch);
});

// أزرار تصنيف المباريات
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

// أزرار التنقل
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

// الوضع الليلي والنهاري
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");

  const isLight = document.body.classList.contains("light-mode");

  themeBtn.textContent = isLight ? "🌙" : "☀";
  localStorage.setItem("hscore-theme", isLight ? "light" : "dark");
});

if (localStorage.getItem("hscore-theme") === "light") {
  document.body.classList.add("light-mode");
  themeBtn.textContent = "🌙";
}

renderMatches();
renderLeagues();
   
