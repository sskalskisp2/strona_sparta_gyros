"use strict";

/* ===== USTAWIENIA – uzupełnij własnymi danymi ===== */
const CONFIG = {
  phone: "+48 000 000 000",          // numer telefonu
  email: "kontakt@twoja-domena.pl",  // adres e-mail (na niego trafią wiadomości z formularza)
  facebook: "",                      // np. "https://facebook.com/twojprofil" (puste = ukryte)
  instagram: "",                     // np. "https://instagram.com/twojprofil" (puste = ukryte)
  formEndpoint: "https://formspree.io/f/mwloowyr"                   // opcjonalnie np. adres Formspree; puste = otwiera program pocztowy
};

/* ===== MENU – edytuj nazwy, opisy i ceny (zł) ===== */
const MENU = [
  { name: "Pita", cols: ["Mała", "Duża"], items: [
    ["Gyros wieprzowy", "pita grecka, gyros wieprzowy, pomidor, cebula, tzatziki, frytki", [25, 31]],
    ["Gyros z kurczaka", "pita grecka, gyros z kurczaka, pomidor, sałata, sos Sparta (łagodny), frytki", [25, 31]],
    ["Szaszłyk z kurczaka (kalamaki)", "pita grecka, szaszłyk z kurczaka, pomidor, sałata, sos Sparta (łagodny), frytki", [25, 31]],
    ["Kofta wołowo-barania", "pita grecka, mięso wołowo-baranie, pomidor, cebula, tzatziki, frytki", [26, 32]],
    ["Mieszane mięso", "pita grecka, 2 rodzaje mięsa do wyboru, pomidor, cebula, tzatziki, frytki", [26, 32]],
    ["Grillowany ser halloumi", "pita grecka, grillowany ser halloumi, pomidor, cebula, tzatziki, frytki", [26, 32]]
  ], extra: ["Dorzuć do pity", [
    ["Ostre papryczki jalapeno", [3]], ["Extra mięso z gyrosa", [6]], ["Bataty zamiast frytek", [4]],
    ["Grillowany ser halloumi", [7]], ["Kofta wołowo-barania", [8]], ["Szaszłyk drobiowy", [8]]
  ]] },
  { name: "Na talerzu", items: [
    ["Gyros wieprzowy", "pita grecka, gyros wieprzowy, pomidor, sałata, cebula, frytki, sosy", [38]],
    ["Gyros z kurczaka", "pita grecka, gyros z kurczaka, pomidor, sałata, cebula, frytki, sosy", [38]],
    ["Szaszłyki z kurczaka (kalamaki)", "pita grecka, szaszłyki z kurczaka, pomidor, sałata, cebula, oliwa, frytki, sosy", [38]],
    ["Kofta wołowo-barania", "pita grecka, kofta wołowo-baranie, pomidor, sałata, cebula, oliwa, frytki, sosy", [39]],
    ["Mieszane mięso", "pita grecka, 2 rodzaje mięsa do wyboru, pomidor, cebula, tzatziki, frytki", [39]],
    ["Grillowany ser halloumi", "pita grecka, grillowany ser halloumi, pomidor, cebula, tzatziki, frytki", [39]]
  ] },
  { name: "Sałatki", items: [
    ["Horiatiki „Grecka klasyczna”", "pomidor, ogórek, papryka, czerwona cebula, greckie oliwki, ser feta, oliwa, oregano, pita grecka", [36]],
    ["Halloumi", "pomidor, ogórek, papryka, czerwona cebula, grillowany ser halloumi, sos majonezowo-musztardowy, oregano, pita grecka", [36]],
    ["Z kurczakiem i parmezanem", "grillowana pierś z kurczaka, pomidor, ogórek, sałata, czerwona cebula, parmezan, sos majonezowo-musztardowy, oregano, pita grecka", [38]]
  ] },
  { name: "Sparta Kids", items: [
    ["Box dziecięcy z gyrosem z kurczaka", "gyros z kurczaka, frytki", [17]],
    ["Box dziecięcy z nuggetsami z kurczaka", "nuggetsy z kurczaka, frytki, ketchup", [19]],
    ["Pita z nuggetsami z kurczaka", "pita grecka, nuggetsy z kurczaka, frytki, ketchup", [22]]
  ] },
  { name: "Dodatki", items: [
    ["Frytki z batatów", "", [19]], ["Frytki", "", [12]], ["Grillowana pita", "", [5]],
    ["Sosy: tzatziki / Sparta łagodny", "", [4]], ["Ketchup", "", [3]]
  ] },
  { name: "Napoje", items: [
    ["Yamas – grecki napój herbaciany", "borówka, mango-miód, cytryna-miód, brzoskwinia-miód", [12]],
    ["Epsa – grecka lemoniada", "cytryna, wiśnia, pink lemonade", [10]],
    ["Coca-Cola, puszka", "", [7]],
    ["Coca-Cola / Coca-Cola Zero / Sprite / Fanta, butelka", "", [10]],
    ["Kropla Beskidu", "", [6]],
    ["Mythos – piwo greckie", "", [18]],
    ["Żywiec Biały, lany", "", [13]],
    ["Żywiec Biały 0%, butelka", "", [12]],
    ["Żywiec 0%: malina, lipa-pigwa, bez-jabłko", "", [12]]
  ] },
  { name: "Oliwa i feta", items: [
    ["Oliwa grecka extra virgin, 750 ml", "wysokiej jakości oliwa z regionu Sparty, województwo Lakonia w Grecji", [60]],
    ["Oliwa grecka extra virgin, 1 l", "", [68]],
    ["Oliwa grecka extra virgin, 3 l", "", [160]],
    ["Oryginalny grecki ser feta, opakowanie 1 kg", "", [90]]
  ] }
];

/* ===== GODZINY: [nazwa, dzień (0 = niedziela), otwarcie, zamknięcie] ===== */
const HOURS = [
  ["Poniedziałek", 1, 11, 21], ["Wtorek", 2, 11, 21], ["Środa", 3, 11, 21], ["Czwartek", 4, 11, 21],
  ["Piątek", 5, 11, 22], ["Sobota", 6, 11, 22], ["Niedziela", 0, 12, 21]
];

const $ = (s, r = document) => r.querySelector(s);
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ----- menu ----- */
const tabs = $("#tabs"), panel = $("#panel");
const prices = (arr) => `<div class="pr">${arr.map((p) => `<span>${p}</span>`).join("")}</div>`;

function showCategory(i) {
  const c = MENU[i];
  tabs.querySelectorAll("button").forEach((b, k) => b.setAttribute("aria-selected", k === i));
  let html = "<ul>";
  if (c.cols) html += `<li class="cols"><span></span><div class="pr">${c.cols.map((t) => `<span>${t}</span>`).join("")}</div></li>`;
  html += c.items.map(([n, d, p]) => `<li><div><h3>${n}</h3>${d ? `<p>${d}</p>` : ""}</div>${prices(p)}</li>`).join("") + "</ul>";
  if (c.extra) html += `<div class="extra"><h3>${c.extra[0]}</h3><ul>${c.extra[1].map(([n, p]) => `<li><div>${n}</div>${prices(p)}</li>`).join("")}</ul></div>`;
  panel.innerHTML = html;
  if (!reduceMotion) panel.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 350, easing: "ease-out" });
}
MENU.forEach((c, i) => {
  const b = document.createElement("button");
  b.type = "button"; b.role = "tab"; b.textContent = c.name;
  b.addEventListener("click", () => showCategory(i));
  tabs.append(b);
});
showCategory(0);

/* ----- godziny i status „otwarte / zamknięte” ----- */
function warsawNow() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Warsaw", weekday: "short", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
  const g = (t) => parts.find((x) => x.type === t).value;
  return { day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(g("weekday")), min: (+g("hour") % 24) * 60 + +g("minute") };
}
const pad = (h) => String(h).padStart(2, "0") + ":00";
function renderHours() {
  const { day, min } = warsawNow();
  $("#hours").innerHTML = HOURS.map(([n, d, o, c]) => `<li class="${d === day ? "today" : ""}"><span>${n}</span><span>${pad(o)}–${pad(c)}</span></li>`).join("");
  const today = HOURS.find((h) => h[1] === day);
  const open = min >= today[2] * 60 && min < today[3] * 60;
  const st = $("#status");
  st.className = "status" + (open ? " open" : "");
  st.textContent = open ? `Otwarte do ${pad(today[3])}` : min < today[2] * 60 ? `Zamknięte, otwieramy o ${pad(today[2])}` : "Zamknięte";
}
renderHours();
setInterval(renderHours, 60000);

/* ----- kontakt ----- */
const info = [
  CONFIG.phone && `<li><small>Telefon</small><a href="tel:${CONFIG.phone.replace(/[^+\d]/g, "")}">${CONFIG.phone}</a></li>`,
  CONFIG.email && `<li><small>E-mail</small><a href="mailto:${CONFIG.email}">${CONFIG.email}</a></li>`,
  `<li><small>Adres</small><span>Jana Pawła II 13, 38-500 Sanok</span></li>`,
  CONFIG.facebook && `<li><small>Facebook</small><a href="${CONFIG.facebook}" target="_blank" rel="noopener">Odwiedź nasz profil</a></li>`,
  CONFIG.instagram && `<li><small>Instagram</small><a href="${CONFIG.instagram}" target="_blank" rel="noopener">Odwiedź nasz profil</a></li>`
].filter(Boolean).join("");
$("#info").innerHTML = info;

const form = $("#form"), msg = $("#formmsg");
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = new FormData(form), data = Object.fromEntries(f);
  let ok = true;
  form.querySelectorAll("input,textarea").forEach((el) => {
    const bad = !el.value.trim() || (el.type === "email" && !/^\S+@\S+\.\S+$/.test(el.value));
    el.classList.toggle("bad", bad);
    if (bad) ok = false;
  });
  msg.className = "formmsg";
  if (!ok) { msg.classList.add("err"); msg.textContent = "Uzupełnij wszystkie pola i wpisz poprawny adres e-mail."; return; }
  if (CONFIG.formEndpoint) {
    try {
      const r = await fetch(CONFIG.formEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: f });
      if (!r.ok) throw new Error();
      form.reset(); msg.classList.add("ok"); msg.textContent = "Dziękujemy! Wiadomość została wysłana.";
    } catch { msg.classList.add("err"); msg.textContent = "Nie udało się wysłać wiadomości. Spróbuj ponownie lub zadzwoń."; }
  } else {
    const body = `${data.msg}\n\nOd: ${data.name} (${data.email})`;
    location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Wiadomość ze strony od " + data.name)}&body=${encodeURIComponent(body)}`;
    msg.classList.add("ok"); msg.textContent = "Otwieramy Twój program pocztowy. Wyślij gotową wiadomość.";
  }
});
form.addEventListener("input", (e) => e.target.classList.remove("bad"));

/* ----- nawigacja mobilna i cień nagłówka ----- */
const nav = $("#nav"), burger = $("#burger");
burger.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
nav.addEventListener("click", (e) => { if (e.target.tagName === "A") { nav.classList.remove("open"); burger.setAttribute("aria-expanded", false); } });
addEventListener("scroll", () => $("#top").classList.toggle("scrolled", scrollY > 10), { passive: true });

/* ----- pochylanie logo za kursorem ----- */
const hero = $("#start"), logo = $("#tilt img");
if (!reduceMotion && matchMedia("(pointer:fine)").matches) {
  hero.addEventListener("mousemove", (e) => {
    const r = hero.getBoundingClientRect();
    logo.style.setProperty("--ry", ((e.clientX - r.left) / r.width - 0.5) * 18 + "deg");
    logo.style.setProperty("--rx", (0.5 - (e.clientY - r.top) / r.height) * 14 + "deg");
  });
  hero.addEventListener("mouseleave", () => { logo.style.setProperty("--rx", "0deg"); logo.style.setProperty("--ry", "0deg"); });
}

/* ----- powiększanie zdjęć ----- */
document.querySelectorAll("[data-zoom]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const lb = document.createElement("div");
    lb.className = "lb"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-label", "Powiększone zdjęcie");
    lb.innerHTML = `<img src="${btn.firstElementChild.src}" alt="${btn.firstElementChild.alt}">`;
    const close = () => { lb.remove(); removeEventListener("keydown", esc); btn.focus(); };
    const esc = (e) => e.key === "Escape" && close();
    lb.addEventListener("click", close);
    addEventListener("keydown", esc);
    document.body.append(lb);
  });
});
