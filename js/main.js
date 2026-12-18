const menuButton = document.querySelector(".menuBotao");
const header = document.querySelector("header");
const compact = window.matchMedia("(max-width: 1040px)");

function setMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "×" : "☰";
}

function updateNavigation() {
  menuButton.hidden = !compact.matches;
  setMenu(false);
}

compact.addEventListener("change", updateNavigation);
updateNavigation();

menuButton.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") !== "true");
});

document.addEventListener("click", (event) => {
  if (!menuButton.contains(event.target)) setMenu(false);
});

header.addEventListener("focusout", (event) => {
  if (!header.contains(event.relatedTarget)) setMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuButton.focus();
  }
});

document.querySelectorAll(".versoes").forEach((versions) => {
  const layouts = versions.closest("article").querySelectorAll(".telas a");
  const choices = versions.querySelectorAll("button");

  function selectLayout(index) {
    choices.forEach((button, i) => {
      button.setAttribute("aria-pressed", String(i === index));
      layouts[i].hidden = i !== index;
    });
  }

  choices.forEach((button, index) => {
    button.addEventListener("click", () => selectLayout(index));
  });
  selectLayout(0);
  versions.hidden = false;
});

const reportLink = document.querySelector(".explorar");
const report = document.querySelector("#portfolio dialog");
const frame = report.querySelector("iframe");

if (report.showModal) {
  reportLink.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    report.showModal();
    frame.src = reportLink.href;
  });
  report.addEventListener("close", () => frame.removeAttribute("src"));
}
