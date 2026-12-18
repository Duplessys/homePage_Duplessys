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

function setupVersions(project, initial = 0) {
  const versions = project.querySelector(".versoes");
  if (!versions) return;
  const layouts = project.querySelectorAll(".telas a");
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
  selectLayout(initial);
  versions.hidden = false;
}

const events = document.querySelector("#eventos");
const detail = document.querySelector("#detalhe");
const content = detail.querySelector(".conteudo");
setupVersions(events);

function openProject(project, index = 0) {
  const copy = project.cloneNode(true);
  const label = copy.querySelector("small");
  detail.querySelector("#assunto").textContent = label.textContent;
  label.remove();
  content.replaceChildren(...copy.childNodes);
  content.querySelectorAll("a").forEach(link => {
    link.target = "_blank";
    link.rel = "noopener";
    link.replaceChildren(link.querySelector("img"), "Abrir imagem em nova aba ↗");
  });
  setupVersions(content, index);
  detail.showModal();
  detail.scrollTop = 0;
}

// Sem suporte a dialog, os artigos continuam disponíveis com links diretos.
if (detail.showModal) {
  const gallery = document.querySelector(".galeria");
  // O documento inerte do template evita baixar imagens ao copiar os painéis.
  const templates = document.createElement("template").content.ownerDocument;
  gallery.querySelectorAll("article").forEach(article => {
    const project = templates.importNode(article, true);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "projeto";
    button.setAttribute("aria-haspopup", "dialog");
    const image = article.querySelector("img");
    image.alt = "";
    const question = document.createElement("strong");
    question.textContent = article.querySelector("h3").textContent;
    const action = document.createElement("span");
    action.textContent = article.id === "emendas" ? "Ver painel · PT / EN →" : "Ver painel →";
    button.append(image, article.querySelector("small"), question, action);
    button.addEventListener("click", () => openProject(project));
    article.replaceChildren(button);
  });
  gallery.classList.add("compacta");

  events.querySelectorAll(".telas a").forEach((link, index) => {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openProject(events, index);
    });
  });
} else {
  setupVersions(document.querySelector("#emendas"));
}

const reportLink = document.querySelector(".explorar");
const report = document.querySelector("#painelMusical");
const frame = report.querySelector("iframe");

if (report.showModal) {
  reportLink.setAttribute("aria-haspopup", "dialog");
  reportLink.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    report.showModal();
    frame.src = reportLink.href;
  });
  report.addEventListener("close", () => frame.removeAttribute("src"));
}

const contactShortcut = document.querySelector(".atalho-contato");
const intro = document.querySelector("#bemVindos");
const contact = document.querySelector("#contato");

const protectedContent = document.querySelectorAll("main img, main a, main button, main summary");

function updateContactShortcut() {
  contactShortcut.hidden = intro.getBoundingClientRect().bottom > header.offsetHeight ||
    contact.getBoundingClientRect().top <= window.innerHeight;
  if (contactShortcut.hidden) return;

  const area = contactShortcut.getBoundingClientRect();
  const overlaps = Array.from(protectedContent).some(element => {
    const rect = element.getBoundingClientRect();
    return rect.right > area.left && rect.left < area.right &&
      rect.bottom > area.top && rect.top < area.bottom;
  });
  contactShortcut.classList.toggle("sobreposto", overlaps);
}

window.addEventListener("scroll", updateContactShortcut, { passive: true });
window.addEventListener("resize", updateContactShortcut);
new ResizeObserver(updateContactShortcut).observe(document.querySelector("main"));
