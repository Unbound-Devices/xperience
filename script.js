const clock = document.getElementById("clock");
const menuButton = document.getElementById("menuButton");
const startMenu = document.getElementById("startMenu");
const menuSearch = document.getElementById("menuSearch");

function updateClock() {
  if (clock) {
    clock.textContent = new Intl.DateTimeFormat([], {
      hour: "2-digit",
      minute: "2-digit"
    }).format(new Date());
  }
}

function setMenuOpen(open) {
  startMenu.hidden = !open;
  menuButton.setAttribute("aria-expanded", String(open));

  if (open) {
    menuSearch.focus();
  }
}

menuButton.addEventListener("click", () => {
  setMenuOpen(startMenu.hidden);
});

document.addEventListener("click", (event) => {
  if (!startMenu.hidden &&
      !startMenu.contains(event.target) &&
      !menuButton.contains(event.target)) {
    setMenuOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !startMenu.hidden) {
    setMenuOpen(false);
    menuButton.focus();
  }
});

menuSearch.addEventListener("input", () => {
  const query = menuSearch.value.trim().toLowerCase();

  document.querySelectorAll(".menu-apps button").forEach((app) => {
    app.hidden = !app.textContent.toLowerCase().includes(query);
  });
});

updateClock();
setInterval(updateClock, 1000);
