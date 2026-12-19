const teams = [
  { id: "accra", name: "Accra United", short: "ACC", city: "Accra", played: 11, won: 8, drawn: 2, lost: 1, for: 24, against: 8, points: 26, form: "WWWDW", crest: "#176b44", ink: "#f1dfa2" },
  { id: "kumasi", name: "Kumasi Stars", short: "KUM", city: "Kumasi", played: 11, won: 7, drawn: 3, lost: 1, for: 21, against: 9, points: 24, form: "WWDWW", crest: "#b93b35", ink: "#fff2dc" },
  { id: "coast", name: "Coastline FC", short: "COA", city: "Takoradi", played: 11, won: 7, drawn: 2, lost: 2, for: 19, against: 10, points: 23, form: "WDWLW", crest: "#2d77a7", ink: "#fff" },
  { id: "volta", name: "Volta Rangers", short: "VOL", city: "Ho", played: 11, won: 6, drawn: 3, lost: 2, for: 18, against: 11, points: 21, form: "DWWLW", crest: "#d89b32", ink: "#18331f" },
  { id: "tema", name: "Tema Athletic", short: "TEM", city: "Tema", played: 11, won: 5, drawn: 4, lost: 2, for: 16, against: 12, points: 19, form: "LWDDW", crest: "#6d4ca0", ink: "#fff" },
  { id: "capital", name: "Capital City", short: "CAP", city: "Koforidua", played: 11, won: 5, drawn: 2, lost: 4, for: 15, against: 14, points: 17, form: "WLLWD", crest: "#1f2f68", ink: "#fff" },
  { id: "savanna", name: "Savanna Lions", short: "SAV", city: "Tamale", played: 11, won: 4, drawn: 4, lost: 3, for: 13, against: 12, points: 16, form: "DWLWD", crest: "#d69d27", ink: "#27351d" },
  { id: "pra", name: "Pra River FC", short: "PRA", city: "Cape Coast", played: 11, won: 4, drawn: 2, lost: 5, for: 12, against: 16, points: 14, form: "LWDLL", crest: "#15858a", ink: "#fff" },
  { id: "eastern", name: "Eastern Grove", short: "EAS", city: "Aburi", played: 11, won: 3, drawn: 3, lost: 5, for: 11, against: 17, points: 12, form: "LDLDW", crest: "#4d7837", ink: "#fff" },
  { id: "north", name: "North Academy", short: "NOR", city: "Bolgatanga", played: 11, won: 2, drawn: 4, lost: 5, for: 10, against: 18, points: 10, form: "DLLDW", crest: "#8a5b37", ink: "#fff" }
];

const fixtures = [
  { id: "m1", home: "accra", away: "coast", status: "upcoming", date: "19 Dec", time: "17:00" },
  { id: "m2", home: "kumasi", away: "tema", status: "upcoming", date: "19 Dec", time: "19:30" },
  { id: "m3", home: "volta", away: "capital", status: "upcoming", date: "20 Dec", time: "15:00" },
  { id: "m4", home: "savanna", away: "pra", status: "upcoming", date: "20 Dec", time: "17:30" },
  { id: "m5", home: "accra", away: "kumasi", status: "result", date: "13 Dec", homeScore: 2, awayScore: 1 },
  { id: "m6", home: "coast", away: "volta", status: "result", date: "13 Dec", homeScore: 1, awayScore: 1 },
  { id: "m7", home: "tema", away: "savanna", status: "result", date: "12 Dec", homeScore: 3, awayScore: 0 }
];

const tabs = ["home", "fixtures", "table", "teams"];
let fixtureFilter = "all";
let toastTimer;

const getTeam = id => teams.find(team => team.id === id);

function loadFavorites() {
  try {
    return JSON.parse(localStorage.getItem("chaina-league-favorites") || "[]");
  } catch {
    return [];
  }
}

let favorites = loadFavorites();

function crest(team) {
  return `<span class="team-crest" style="--crest:${team.crest};--crest-ink:${team.ink}" aria-label="${team.name} crest">${team.short}</span>`;
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

function setTab(tab) {
  if (!tabs.includes(tab)) return;
  document.querySelectorAll(".view").forEach(view => view.classList.toggle("active", view.id === `${tab}-view`));
  document.querySelectorAll(".nav-item").forEach(button => button.classList.toggle("active", button.dataset.tab === tab));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderFeaturedMatch() {
  const home = getTeam("accra");
  const away = getTeam("coast");
  document.querySelector("#featured-teams").innerHTML = `
    <div class="featured-team">${crest(home)}<strong>${home.name}</strong></div>
    <div class="match-time"><strong>17:00</strong><small>Accra Arena</small></div>
    <div class="featured-team">${crest(away)}<strong>${away.name}</strong></div>`;
  const button = document.querySelector("[data-favorite]");
  const active = favorites.includes("accra");
  button.classList.toggle("active", active);
  button.textContent = active ? "♥" : "♡";
}

function fixtureRow(fixture) {
  const home = getTeam(fixture.home);
  const away = getTeam(fixture.away);
  const isResult = fixture.status === "result";
  return `<article class="fixture-row">
    <time class="fixture-time">${isResult ? fixture.date : fixture.time}<br>${isResult ? "FT" : fixture.date}</time>
    <div class="fixture-team">${crest(home)}<span>${home.name}</span></div>
    <div class="fixture-score">${isResult ? `<strong>${fixture.homeScore} - ${fixture.awayScore}</strong>` : `<strong>VS</strong>`}<small>${isResult ? "FT" : "LIVE"}</small></div>
    <div class="fixture-team">${crest(away)}<span>${away.name}</span></div>
  </article>`;
}

function renderFixtures() {
  const shown = fixtureFilter === "all"
    ? fixtures.slice(0, 6)
    : fixtures.filter(fixture => fixtureFilter === "results" ? fixture.status === "result" : fixture.status === "upcoming");
  document.querySelector("#fixtures-list").innerHTML = shown.map(fixtureRow).join("");
  document.querySelector("#home-fixtures").innerHTML = fixtures.filter(fixture => fixture.status === "upcoming").slice(0, 3).map(fixtureRow).join("");
}

function tableRow(team, position, full = false) {
  return `<div class="table-row">
    <span class="table-position">${position}</span>
    <div class="table-team">${crest(team)}<span>${team.name}</span></div>
    <span class="table-stat">${team.played}</span>
    ${full ? `<span class="table-stat">${team.won}</span>` : ""}
    ${full ? `<span class="table-stat">${team.drawn}</span>` : `<span class="table-stat">${team.won}</span>`}
    ${full ? `<span class="table-stat">${team.lost}</span>` : `<span class="table-stat">${team.lost}</span>`}
    ${full ? `<span class="table-stat">${team.for - team.against}</span>` : ""}
    <span class="table-stat points">${team.points}</span>
  </div>`;
}

function renderTables() {
  const home = teams.slice(0, 5);
  document.querySelector("#home-table").innerHTML = `
    <div class="table-row table-head"><span>Pos</span><span>Club</span><span>P</span><span>W</span><span>GD</span><span>Pts</span></div>
    ${home.map((team, index) => `<div class="table-row">
      <span class="table-position">${index + 1}</span>
      <div class="table-team">${crest(team)}<span>${team.name}</span></div>
      <span class="table-stat">${team.played}</span>
      <span class="table-stat">${team.won}</span>
      <span class="table-stat">${team.for - team.against}</span>
      <span class="table-stat points">${team.points}</span>
    </div>`).join("")}`;

  document.querySelector("#full-table").innerHTML = `
    <div class="table-row table-head"><span>Pos</span><span>Club</span><span>P</span><span>W</span><span>D</span><span>L</span><span>GD</span><span>Pts</span></div>
    ${teams.map((team, index) => tableRow(team, index + 1, true)).join("")}`;
}

function renderTeams(query = "") {
  const normalized = query.trim().toLowerCase();
  const shown = teams.filter(team => `${team.name} ${team.city}`.toLowerCase().includes(normalized));
  document.querySelector("#team-grid").innerHTML = shown.length
    ? shown.map(team => `<article class="team-card">${crest(team)}<div class="team-card-info"><strong>${team.name}</strong><small>${team.city} · ${team.form}</small></div></article>`).join("")
    : `<div class="empty-state"><h2>No club found</h2><p>Try another club name or city.</p></div>`;
}

document.addEventListener("click", event => {
  const tabButton = event.target.closest("[data-tab], [data-tab-link]");
  if (tabButton) {
    setTab(tabButton.dataset.tab || tabButton.dataset.tabLink);
    return;
  }

  const filterButton = event.target.closest("[data-fixture-filter]");
  if (filterButton) {
    fixtureFilter = filterButton.dataset.fixtureFilter;
    document.querySelectorAll("[data-fixture-filter]").forEach(button => button.classList.toggle("active", button === filterButton));
    renderFixtures();
    return;
  }

  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) {
    const teamId = favoriteButton.dataset.favorite;
    if (favorites.includes(teamId)) {
      favorites = favorites.filter(id => id !== teamId);
      showToast("Match removed from favorites");
    } else {
      favorites.push(teamId);
      showToast("Match added to favorites");
    }
    localStorage.setItem("chaina-league-favorites", JSON.stringify(favorites));
    renderFeaturedMatch();
  }
});

document.querySelector("#team-search").addEventListener("input", event => renderTeams(event.target.value));

renderFeaturedMatch();
renderFixtures();
renderTables();
renderTeams();
