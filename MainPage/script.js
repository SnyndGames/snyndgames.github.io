document.documentElement.classList.add("js");

const header = document.querySelector(".site-header");
const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 0);
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

function setMenu(open) {
  siteNav.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "Cerrar" : "Menú";
}

if (menuToggle) {
  menuToggle.addEventListener("click", () => setMenu(!siteNav.classList.contains("is-open")));
  siteNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
      setMenu(false);
      menuToggle.focus();
    }
  });
}

const rotatingWord = document.querySelector(".rotating-word");
const words = ["juegos.", "ideas.", "arte.", "innovación.", "creatividad.", "entretenimiento.", "sueños."];

if (rotatingWord && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let wordIndex = 0;
  setInterval(() => {
    rotatingWord.classList.add("is-leaving");
    setTimeout(() => {
      wordIndex = (wordIndex + 1) % words.length;
      rotatingWord.textContent = words[wordIndex];
      rotatingWord.classList.remove("is-leaving");
    }, 300);
  }, 2800);
}

const tabList = document.querySelector(".world-tabs");
const worlds = [...document.querySelectorAll(".world")];

if (tabList) {
  const tabs = worlds.map((world, index) => {
    const tab = document.createElement("button");
    tab.type = "button";
    tab.id = `${world.id}-tab`;
    tab.textContent = world.dataset.name;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", world.id);
    tab.addEventListener("click", () => selectWorld(index));
    world.setAttribute("role", "tabpanel");
    world.setAttribute("aria-labelledby", tab.id);
    world.querySelectorAll("img").forEach((image) => (image.loading = "eager"));
    tabList.append(tab);
    return tab;
  });
  tabList.setAttribute("role", "tablist");

  function selectWorld(selected) {
    tabs.forEach((tab, index) => {
      const active = index === selected;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      worlds[index].classList.toggle("is-active", active);
    });
  }

  tabList.addEventListener("keydown", (event) => {
    const current = tabs.indexOf(document.activeElement);
    const targets = {
      ArrowRight: (current + 1) % tabs.length,
      ArrowLeft: (current - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!(event.key in targets)) return;
    event.preventDefault();
    selectWorld(targets[event.key]);
    tabs[targets[event.key]].focus();
  });

  selectWorld(0);
}

const copyButton = document.querySelector(".copy-email");

if (copyButton && navigator.clipboard) {
  const status = document.querySelector(".copy-status");
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copyButton.dataset.email);
      status.textContent = "Correo copiado";
    } catch {
      status.textContent = "No se pudo copiar. Selecciona el correo y cópialo.";
    }
    setTimeout(() => (status.textContent = ""), 4000);
  });
}

const currentYear = document.querySelector(".current-year");
if (currentYear) currentYear.textContent = new Date().getFullYear();
