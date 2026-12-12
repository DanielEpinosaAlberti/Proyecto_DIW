"use strict";

const byId = (id) => document.getElementById(id);

function setUpThemeToggle() {
  const toggle = document.querySelector(".theme-toggle");
  if (!toggle) return;

  const label = toggle.querySelector(".theme-toggle__label");
  const icon = toggle.querySelector(".theme-toggle__icon");

  function updateThemeButton() {
    const isLight = document.documentElement.classList.contains("light-theme");
    toggle.setAttribute("aria-pressed", String(isLight));
    toggle.setAttribute("aria-label", isLight ? "Cambiar al tema oscuro" : "Cambiar al tema claro");
    label.textContent = isLight ? "Tema oscuro" : "Tema claro";
    icon.textContent = isLight ? "◐" : "☼";
  }

  toggle.addEventListener("click", () => {
    const isLight = document.documentElement.classList.toggle("light-theme");
    try {
      localStorage.setItem("raidfinder-theme", isLight ? "light" : "dark");
    } catch {
      // The selected theme still works for the current page if storage is unavailable.
    }
    updateThemeButton();
  });

  updateThemeButton();
}

const alternateCharacters = {
  uther: { name: "Uther_Light", race: "Humano", className: "Paladín", icon: "paladin", role: "Sanador", gear: 192, rating: "4,7 / 5" },
  thrall: { name: "Thrall_EU", race: "Orco", className: "Guerrero", icon: "warrior", role: "Tanque", gear: 205, rating: "4,5 / 5" },
};

function classIcon(icon) {
  const icons = { warrior: "guerrero", paladin: "paladin", hunter: "cazador", rogue: "picaro", priest: "sacerdote", shaman: "chaman", mage: "mago", warlock: "brujo", druid: "druida" };
  return "assets/clases/" + icons[icon] + ".png";
}

function filterRaids() {
  const form = byId("raid-filter-form");
  const cards = [...document.querySelectorAll(".raid-card")];

  function update() {
    const criteria = new FormData(form);
    const query = criteria.get("search").trim().toLocaleLowerCase("es");

    for (const card of cards) {
      const match = ["raid", "language", "date"].every((key) => {
        const value = criteria.get(key);
        return !value || value === card.dataset[key];
      });
      card.hidden = !match || !card.querySelector("header").textContent.toLocaleLowerCase("es").includes(query);
    }

    byId("no-raids").hidden = cards.some((card) => !card.hidden);
  }

  form.addEventListener("input", update);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    update();
  });
  update();
}

function updateComposition(form) {
  const list = byId("raid-slots");
  const roles = [
    { field: "tanks", name: "Tanque", initial: "T", icon: "tank" },
    { field: "healers", name: "Sanador", initial: "H", icon: "healer" },
    { field: "dps", name: "DPS", initial: "D", icon: "dps" },
  ];

  function update() {
    const slots = document.createDocumentFragment();

    for (const { field, name, initial, icon } of roles) {
      const amount = Math.min(40, Number(form.elements[field].value));

      for (let index = 1; index <= amount; index++) {
        const item = document.createElement("li");
        const roleIcon = document.createElement("img");
        const desktop = document.createElement("span");
        const mobile = document.createElement("span");
        const description = document.createElement("span");
        const availability = document.createElement("small");

        roleIcon.src = "assets/roles/" + icon + ".png";
        roleIcon.alt = "";
        roleIcon.setAttribute("aria-hidden", "true");
        desktop.className = "desktop-only";
        desktop.textContent = name;
        mobile.className = "mobile-only";
        mobile.textContent = initial + index;
        description.className = "visually-hidden";
        description.textContent = name + " " + index + ": disponible";
        availability.className = "desktop-only";
        availability.textContent = "Disponible";

        for (const element of [desktop, mobile, availability]) {
          element.setAttribute("aria-hidden", "true");
        }

        item.append(roleIcon, desktop, mobile, description, availability);
        slots.append(item);
      }
    }

    const total = slots.childElementCount;
    const capacity = form.elements.capacity;

    list.replaceChildren(slots);
    byId("slot-count").value = total;
    capacity.setCustomValidity(total === Number(capacity.value)
      ? ""
      : "La capacidad tiene que coincidir con la suma de las plazas por rol.");
  }

  form.addEventListener("input", (event) => {
    if (event.target.type === "number") update();
  });
  update();
}

function setUpChat(form) {
  const raid = new URLSearchParams(location.search).get("raid");
  const raids = {
    onyxia: ["Onyxia", "Raid rápida · Hoy, ", "22:30", "18 / 20"],
    "blackwing-lair": ["Blackwing Lair", "Progresión · Mañana, ", "20:00", "37 / 40"],
  };

  if (Object.hasOwn(raids, raid)) {
    const [name, subtitle, hour, occupancy] = raids[raid];
    const time = document.createElement("time");
    time.dateTime = hour;
    time.textContent = hour + " CEST";
    byId("raid-name").textContent = name;
    byId("raid-schedule").replaceChildren(subtitle, time);
    byId("member-count").textContent = occupancy;
  }

  const members = document.querySelector(".chat-members");
  if (matchMedia("(max-width: 760px)").matches) members.open = false;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = byId("message");
    const text = input.value.trim();
    if (!text) {
      input.focus();
      return;
    }

    const item = document.createElement("li");
    const heading = document.createElement("p");
    const name = document.createElement("strong");
    const time = document.createElement("time");
    const message = document.createElement("p");
    const hour = new Date().toLocaleTimeString("es-ES", {
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    });

    item.className = "own-message";
    name.textContent = "Kaelthas_EU · Tú";
    time.dateTime = hour;
    time.textContent = hour;
    message.textContent = text;
    heading.append(name, " ", time);
    item.append(heading, message);
    byId("messages").append(item);
    item.scrollIntoView({ block: "nearest" });
    form.reset();
    input.focus();
  });
}

function setUpLogin() {
  const password = byId("password");
  const toggle = byId("toggle-password");
  toggle.hidden = false;
  toggle.addEventListener("click", () => {
    const show = password.type === "password";
    password.type = show ? "text" : "password";
    toggle.textContent = show ? "Ocultar" : "Mostrar";
    toggle.setAttribute("aria-pressed", String(show));
  });
}

function setUpRating(form) {
  form.addEventListener("input", (event) => {
    const { name, value } = event.target;
    if (name === "rating") byId("current-rating").value = value + " de 5";
    if (name === "comment") byId("comment-count").value = value.length + " / 500";
  });
}

function setUpRequests() {
  const pending = byId("pending-count");

  for (const button of document.querySelectorAll(".reject")) {
    button.addEventListener("click", () => {
      button.closest("tr").hidden = true;
      pending.value = Number(pending.value) - 1;
      document.querySelector(".table-panel").focus();
      byId("status").textContent = "Solicitud retirada de la vista. Quedan " + pending.value + " solicitudes pendientes.";
    });
  }
}

function activeCharacter(id) {
  try {
    if (id) sessionStorage.setItem("raidfinder.personaje", id);
    return sessionStorage.getItem("raidfinder.personaje") || "kaelthas";
  } catch {
    return id || "kaelthas";
  }
}

function showAccountAvatar(id) {
  const accountLink = document.querySelector(".account__avatar");
  if (!accountLink) return;

  const character = Object.hasOwn(alternateCharacters, id) ? alternateCharacters[id] : null;
  const accountName = document.querySelector(".account__name");
  accountName.textContent = character
    ? character.name + " · " + character.race + " · " + character.className
    : "Kaelthas_EU · Undead Mage";
  accountLink.setAttribute("aria-label", "Perfil de " + (character?.name || "Kaelthas"));
  accountLink.querySelector("img").src = classIcon(character?.icon || "mage");
}

function setUpCharacters(list) {
  function showSelection(id) {
    for (const card of list.querySelectorAll("[data-character]")) {
      const isPrimary = card.dataset.character === "kaelthas";
      const selected = card.dataset.character === id;
      const button = card.querySelector("button");
      const [circle, dot] = card.querySelectorAll(".selection-mark img");

      card.classList.toggle("is-active", selected);
      circle.src = selected ? "assets/personaje-opcion-activa.svg" : "assets/personaje-opcion.svg";
      dot.hidden = !selected;
      card.querySelector(".character-status").textContent =
        (isPrimary ? "Principal" : "Alternativo") + (selected ? " · Activo" : "");
      button.textContent = selected ? "Personaje activo" : "Elegir personaje";
      button.setAttribute("aria-pressed", String(selected));
    }
  }

  showSelection(activeCharacter());
  list.addEventListener("click", (event) => {
    const button = event.target.closest(".character-select");
    if (!button) return;

    const id = activeCharacter(button.closest("[data-character]").dataset.character);
    showSelection(id);
    showAccountAvatar(id);
  });
}

function showProfile() {
  const id = activeCharacter();
  if (!Object.hasOwn(alternateCharacters, id)) return;

  const { name, race, className, icon, role, gear, rating } = alternateCharacters[id];
  byId("profile-avatar").src = classIcon(icon);
  const fields = {
    "character-name": name,
    "profile-description": race + " · " + className + " · Nivel 60",
    "profile-specialization": role,
    "profile-race": race,
    "profile-class": className,
    "profile-role": role,
    "profile-rating": rating,
    "detail-race": race,
    "detail-class": className,
    "detail-specialization": "—",
    "detail-main-ability": "—",
    "detail-professions": "—",
    "detail-gear-score": gear,
  };

  for (const [fieldId, value] of Object.entries(fields)) {
    byId(fieldId).textContent = value;
  }
}

showAccountAvatar(activeCharacter());
setUpThemeToggle();
if (byId("raid-filter-form")) filterRaids();
if (byId("group-template-form")) updateComposition(byId("group-template-form"));
if (byId("message-form")) setUpChat(byId("message-form"));
if (byId("login-form")) setUpLogin();
if (byId("rating-form")) setUpRating(byId("rating-form"));
if (byId("pending-count")) setUpRequests();
if (byId("characters")) setUpCharacters(byId("characters"));
if (byId("character-name")) showProfile();

const level = byId("level");
if (level) {
  level.addEventListener("input", () => {
    byId("current-level").value = level.value;
  });
}

for (const form of document.querySelectorAll("form[data-demo]")) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const destination = new URL(event.submitter?.getAttribute("formaction") || form.action, location.href);
    if (form.id === "group-template-form" && destination.pathname.endsWith("/chat.html")) {
      destination.searchParams.set("raid", form.elements.raid.value);
    }
    location.assign(destination);
  });
}

for (const button of document.querySelectorAll("[data-unavailable]")) {
  button.addEventListener("click", () => {
    byId("status").textContent = button.dataset.unavailable;
  });
}
