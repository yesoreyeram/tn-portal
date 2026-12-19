"use strict";
const $ = (s) => document.querySelector(s),
  main = $("main");
const demo = location.pathname.includes("/next-gen"),
  key = demo ? "tn-demo" : "tn-current";
let state = { saved: [], done: {}, activity: [] };
try {
  Object.assign(state, JSON.parse(localStorage.getItem(key)));
} catch {}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {}
}
const t = (a, b) => (state.ta && b ? b : a);
const name = (r) => t(r.name, r.ta);
const esc = (x) =>
  String(x)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;");
const groupName = (i) =>
  t(
    groups[i],
    [
      "சான்றிதழ்கள்",
      "கட்டணங்கள்",
      "நிலம் மற்றும் வீடு",
      "சென்னை சேவைகள்",
      "சுகாதாரம் மற்றும் நலன்",
      "புகார் மற்றும் நீதி",
      "போக்குவரத்து",
      "கல்வி மற்றும் வேலை",
      "தொழில் மற்றும் விவசாயம்",
      "பண்பாடு",
      "அரசு இணையதளங்கள்",
      "மாவட்டங்கள்",
      "மாநகராட்சிகள்",
      "நகராட்சிகள்",
      "துறைகள்",
    ][i],
  );
const paths = [
  "M14 1 3 14h8l-1 9 11-13h-8Z",
  "M9 5 2 2v17l7 3 6-3 7 2v-9M9 5v17M15 15v4M21 6q0 3-5 8-5-5-5-8a5 5 0 1 1 10 0M16 6h.1",
  "M13 2H4v20h8M13 2l6 6v3M13 2v6h6M8 11h5M8 15h2M21 16a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M15 19v3l2-1 3 1v-3",
  "M2 4h20v16H2zM10 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0M5 16q3-5 6 0M14 9h5M14 13h5M14 16h3",
  "M2 11 12 2l10 9M5 9v12h14V9M9 21v-7h6v7",
  "M3 10l3-6h12l3 6M3 10h18l1 3v5H2v-5ZM5 14h2m10 0h2M4 18v3h3v-3m10 0v3h3v-3",
  "M4 17V6q0-4 8-4t8 4v11q0 2-2 2H6q-2 0-2-2M4 7h16M4 13h16M7 16h1m8 0h1M6 19v3m12-3v3",
  "M21 11a9 9 0 0 1-9 9q-2 0-4-1L2 21l2-6A9 9 0 1 1 21 11ZM8 9h8M8 13h5",
  "M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0",
  "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2Q4 12 12 22Q20 12 12 2",
  "M5 2h14v20l-7-5-7 5Z",
  "M2 22h20M4 20v-3h16v3M4 15h16M5 12h14M6 9h12M7 6h10M8 3h8M8 1v2m4-2v2m4-2v2M8 6l-3 9m11-9 3 9M10 21v-3h4v3",
];
const icon = (i) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[i]}"/></svg>`;
const link = (h, n) => `<a href="#${h}">${n}</a>`;
const btn = (act, n, cls = "") =>
  `<button class="${cls}" data-action="${act}">${n}</button>`;
const all = () =>
  t(demo ? "All services" : "All websites", demo ? "சேவைகள்" : "இணையதளங்கள்");
const area = () => t("My area", "என் பகுதி"),
  events = () => t("Life events", "வாழ்க்கை நிகழ்வுகள்"),
  saved = () => t("Saved", "சேமிப்பு"),
  activity = () => t("My activity", "என் பதிவுகள்");
function shell() {
  document.documentElement.lang = t("en", "ta");
  $("header").innerHTML =
    `<div class="tabs"><div class="wrap"><a href="/" class="${demo ? "" : "on"}">${t("Current websites", "இன்றைய தளங்கள்")}</a><a href="/next-gen" class="${demo ? "on" : ""}">${t("Next-gen prototype", "புதிய மாதிரி")}</a><span>${demo ? t("Simulation only · No real transactions", "மாதிரி மட்டும்") : t("Independent public service directory", "சுயாதீன சேவைப் பட்டியல்")}</span></div></div>
 <div class="wrap bar"><a class="logo" href="#home">${icon(11)}<div>${t("Tamil Nadu", "தமிழ்நாடு")}<small>${t("Public services", "அரசு சேவைகள்")}</small></div></a><nav>${link("all", all())}${link("events", events())}${link("area", area())}${link("all/14", groupName(14))}${demo ? link("activity", activity()) : ""}</nav><div class="tools">${link("saved", icon(10) + saved())}${btn("lang", icon(9) + t("தமிழ்", "English"))}</div></div>`;
  $("footer").innerHTML =
    `<div class="wrap"><div class="quick">${link("about", t("About this project", "இந்தத் திட்டம்"))}${link("all/11", groupName(11))}${link("all/12", groupName(12))}${demo ? link("activity", activity()) : btn("csv", t("Download directory (CSV)", "பதிவிறக்கம் (CSV)"))}</div><p>${t("Independent proposal. This is not a government website.", "சுயாதீன மாதிரி. இது அரசு இணையதளம் அல்ல.")} ${demo ? t("All records and transactions are fictional.", "பதிவுகள் மாதிரி மட்டுமே.") : t("Check current instructions with the linked provider.", "துறை இணையதளத்தில் விவரங்களைச் சரிபார்க்கவும்.")}</p></div>`;
}
const box = (q = "") =>
  `<form class="search" role="search"><input type="search" aria-label="Search" autocomplete="off" maxlength="90" placeholder="${t("Search services or departments", "சேவை அல்லது துறை தேடுக")}" value="${esc(q)}"><button class="btn">${icon(8)}${t("Search", "தேடு")}</button><div class="suggest"></div></form>`;
const hints = [
  "Birth, income and voter records",
  "Electricity, water and property tax",
  "Patta, registration and planning",
  "Corporation, buses and Metro Water",
  "Ration cards, insurance and benefits",
  "Police, courts and public grievances",
  "Driving licences, buses and trains",
  "Admissions, exams and employment",
  "Licences, tenders and farming",
  "Temples, libraries and sports",
  "Government orders, forms and contacts",
];
function topics(ids) {
  return `<div class="topics">${ids.map((i) => link("all/" + i, `<b>${groupName(i)}</b><small>${state.ta ? groups[i] : hints[i] || records.filter((r) => r.group === groups[i]).length + " listings"}</small>`)).join("")}</div>`;
}
function home() {
  const cards = [12, 21, "birth", 44, "tax", 70, 68, 57];
  return `<div class="hero"><div class="wrap"><div class="lead"><h1>${demo ? t("How can we help you?", "என்ன உதவி தேவை?") : t("Find a government service", "அரசு சேவைகளைத் தேடுக")}</h1><p>${demo ? t("Try services in one place using sample data.", "மாதிரி தரவுடன் சேவைகளை முயற்சிக்கவும்.") : t("Explore public websites across Tamil Nadu.", "தமிழ்நாடு முழுவதும் உள்ள இணையதளங்களைப் பாருங்கள்.")}</p>${box()}<div class="quick"><b>${t("Quick links", "விரைவு")}</b>${link("s/1", t("e-Sevai", "இ-சேவை"))}${link("s/6", t("Aadhaar", "ஆதார்"))}${link("s/23", "TNREGINET")}</div></div></div><div class="art"><img src="/tn.webp" alt=""></div></div>
 <div class="wrap"><section class="block"><div class="row"><h2>${t("Popular services", "முக்கிய சேவைகள்")}</h2>${link("all", all())}</div><div class="cards">${cards.map((id, i) => `<a class="tile" href="#${records[id] ? "s/" + id : id}">${icon(i)}<span>${id === "tax" ? t("Pay property tax", "சொத்து வரி") : id === "birth" ? t("Birth certificate", "பிறப்புச் சான்றிதழ்") : name(records[id])}</span></a>`).join("")}</div></section><section class="block"><div class="row"><h2>${t("Browse by category", "வகை வாரியாக")}</h2></div>${topics([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14])}</section><section class="block"><div class="row"><h2>${area()}</h2></div>${topics([11, 12, 13])}</section></div>`;
}
const label = (r) =>
  r.tags === "locator"
    ? t("State locator only", "மாநிலப் பட்டியல்")
    : new URL(r.url).hostname;
const mark = (r) =>
  btn(
    "save/" + r.id,
    state.saved.includes(r.id) ? t("Unsave", "நீக்கு") : t("Save", "சேமி"),
  );
function list(items) {
  return (
    items
      .map(
        (r) =>
          `<div class="line"><a href="#s/${r.id}"><b>${name(r)}</b><small>${groupName(groups.indexOf(r.group))} ${demo ? "" : " · " + label(r)}</small></a>${demo ? "" : `<a style="flex:none" target="_blank" rel="noopener noreferrer" href="${r.url}" aria-label="Open ${r.name}">${t("Open", "திற")}</a>`}${mark(r)}</div>`,
      )
      .join("") ||
    `<p>${t("No entries here yet. Try another search.", "பதிவுகள் இல்லை.")}</p>`
  );
}
function cataloguePage(i, q) {
  const results = search(
    q,
    groups[i] ? records.filter((r) => r.group === groups[i]) : records,
  );
  return `<h1>${groups[i] ? groupName(i) : all()}</h1>${box(q)}<div class="quick"><select aria-label="Category"><option value="-1">${all()}</option>${groups.map((g, j) => `<option value="${j}" ${j === i ? "selected" : ""}>${groupName(j)}</option>`).join("")}</select>${results.length} ${t("results", "முடிவுகள்")} ${link("all", t("Reset", "மீட்டமை"))}</div>${/property tax|சொத்து வரி/i.test(q) ? "<p>" + link("tax", t("Find the right tax authority", "வரி செலுத்தும் இடம்")) + "</p>" : ""}${list(results)}`;
}
const plans = [
  ["Having a baby", "குழந்தைப் பிறப்பு", [47, 0, 44, 46]],
  ["Moving home", "வீடு மாறுதல்", [6, 9, 13, 44, 70]],
  ["Looking for work", "வேலை தேடுதல்", [91, 92, 87, 86]],
  ["Buying a home", "வீடு வாங்குதல்", [21, 23, 25, 22]],
];
function plan(i) {
  if (!plans[i])
    return (
      "<h1>" +
      events() +
      "</h1>" +
      plans
        .map(
          ([en, ta], j) =>
            '<div class="line">' + link("events/" + j, t(en, ta)) + "</div>",
        )
        .join("")
    );
  const [en, ta, ids] = plans[i];
  return `<h1>${t(en, ta)}</h1><p>${t("Your personal checklist on this device. Ticking a task does not submit anything.", "இந்தச் சாதனத்தில் உங்கள் தனிப்பட்ட பட்டியல்.")}</p>${ids.map((id) => `<div class="line"><input type="checkbox" data-step="${i}-${id}" aria-label="${name(records[id])}" ${state.done[i + "-" + id] ? "checked" : ""}>${link("s/" + id, name(records[id]))}</div>`).join("")}<div class="quick">${btn("clear/" + i, t("Reset checklist", "மீட்டமை"))}${link("events", events())}</div>`;
}
const options = {
  0: ["Birth · Sample A", "Death · Sample B"],
  1: ["Income certificate", "Community certificate", "Nativity certificate"],
  12: ["Domestic connection · ₹840", "Commercial connection · ₹1,260"],
  15: ["Property tax · ₹1,250", "Water bill · ₹320"],
  21: ["Patta · Survey 24/1", "Chitta · Survey 24/1", "FMB · Survey 24/1"],
  23: ["Encumbrance certificate", "Guideline value"],
  31: ["Residential · ₹1,500", "Commercial · ₹3,200"],
  32: ["Streetlight", "Pothole", "Missed waste collection"],
  33: ["Water supply · ₹280", "Sewerage · ₹150"],
  35: ["Birth · Sample A", "Death · Sample B"],
  44: ["New family card", "Add family member", "Change address"],
  57: ["Service delay", "Road repair", "Water supply"],
  68: ["Chennai to Madurai · 08:00", "Coimbatore to Salem · 10:30"],
  70: ["Learner’s licence", "Renew licence", "Book driving test"],
};
const defaults = {
  pay: ["Sample bill A · ₹500", "Sample bill B · ₹900"],
  record: ["Sample A", "Sample B"],
  apply: ["New application", "Update existing application"],
  book: ["Morning · 10:00", "Afternoon · 14:00"],
  report: ["Delay", "Service problem"],
  help: ["Request information", "Request an appointment"],
};
const modes = {
  pay: "Pay sample bill",
  record: "View sample record",
  apply: "Apply",
  book: "Book",
  report: "Submit complaint",
  help: "Request assistance",
};
function detail(r) {
  const extras =
    r.group === "City corporations" || r.group === "Municipalities"
      ? r.name === "Chennai"
        ? [31, 32, 33, 35]
        : [15, 0, 57]
      : r.group === "Districts"
        ? [1, 21, 45, 57]
        : [];
  return `<p>${link("all/" + groups.indexOf(r.group), groupName(groups.indexOf(r.group)))}</p><h1>${name(r)}</h1>
 ${
   demo
     ? `<form id="trial" class="panel"><h2>${modes[r.type]}</h2><p>${t("Simulation only. No information or payment will be sent.", "மாதிரி மட்டுமே. பணம் அல்லது தகவல் அனுப்பப்படாது.")}</p>${(options[r.id] || defaults[r.type]).map((o, i) => `<label><input type="radio" name="choice" value="${i}" ${i ? "" : "checked"}>${o}</label>`).join("")}<button class="btn">${t("Review", "சரிபார்")}</button></form>`
     : `<div class="panel"><h2>${label(r)}</h2><p>${r.tags === "locator" ? "Look up this town in the state directory. A dedicated website is unconfirmed." : t("Continue on the provider’s website in a new tab.", "துறையின் இணையதளம் புதிய தாவலில் திறக்கும்.")}</p><a class="btn" href="${r.url}" target="_blank" rel="noopener noreferrer">${t("Open website", "தளத்தைத் திறக்க")}</a></div>`
 }
 <div class="quick">${mark(r)}${[15, 16, 17, 31].includes(r.id) ? link("tax", "Check tax authority") : ""}${demo ? link("activity", activity()) : ""}</div><h2>${t("Related services", "தொடர்புடைய சேவைகள்")}</h2>${list(extras.length ? extras.map((id) => records[id]) : records.filter((x) => x.group === r.group && x !== r).slice(0, 3))}`;
}
function sample(row) {
  let r = records[row.id];
  return [
    row.ref,
    name(r),
    (options[row.id] || defaults[r.type])[row.choice],
    r.type === "record"
      ? {
          0: "Registry 03 · Sample A/B · 2024",
          35: "GCC sample register · 2024",
          21: "Sample village · Plot 24/1 · 0.12 ha",
        }[row.id] || "Sample entry · 2026"
      : { book: "Booking confirmed", pay: "Payment simulated" }[r.type] ||
        "Request received",
    "DEMO ONLY · No official validity",
  ].join("\n");
}
let pending;
function view(route, i, q) {
  if (route === "all") return cataloguePage(i, q);
  if (route === "s" && records[i]) return detail(records[i]);
  if (route === "area")
    return (
      "<h1>" +
      area() +
      "</h1>" +
      box() +
      topics([11, 12, 13, 3]) +
      "<h2>" +
      t("Local tax", "உள்ளாட்சி வரி") +
      "</h2>" +
      link("tax", t("Find my payment service", "வரி செலுத்த"))
    );
  if (route === "tax")
    return (
      "<h1>" +
      t("Who issued your property tax bill?", "சொத்து வரி விதித்த அமைப்பு எது?") +
      "</h1><p>" +
      t(
        "Use the authority on the bill. Your district alone cannot determine where to pay.",
        "வரி ரசீதில் உள்ள அமைப்பைத் தேர்வு செய்யவும்.",
      ) +
      "</p>" +
      list([31, 15, 16, 17].map((id) => records[id]))
    );
  if (route === "birth")
    return (
      "<h1>" +
      t("Where was the birth registered?", "பிறப்பு பதிவான இடம் எது?") +
      "</h1>" +
      [35, 0]
        .map(
          (id, j) =>
            '<div class="line">' +
            link(
              "s/" + id,
              j
                ? t("Elsewhere in Tamil Nadu", "பிற பகுதிகள்")
                : t("Greater Chennai Corporation", "சென்னை மாநகராட்சி"),
            ) +
            "</div>",
        )
        .join("") +
      "<p>" +
      t(
        "For records before 2018, ask the local registrar.",
        "2018க்கு முந்தைய பதிவுகளுக்கு உள்ளாட்சி அமைப்பை அணுகவும்.",
      ) +
      "</p>"
    );
  if (route === "events") return plan(i);
  if (route === "saved")
    return (
      "<h1>" + saved() + "</h1>" + list(state.saved.map((id) => records[id]))
    );
  if (route === "about")
    return (
      "<h1>" +
      t("About this project", "திட்டம் பற்றி") +
      "</h1><p>Independent design proposal for Tamil Nadu. Directory sources include the Tamil Nadu government, NIC, IGOD and the urban local body locator. The catalogue is a December 2026 snapshot and coverage is partial. Eight towns use a shared locator. Some names and sample steps remain in English. Local preferences and sample activity stay in your browser. Only the current directory links to real services.</p>"
    );
  if (demo && route === "review" && pending) {
    const r = records[pending.id];
    return `<h1>${name(r)}</h1><div class="panel"><h2>${t("Review your selection", "தேர்வைச் சரிபார்க்கவும்")}</h2><p>${(options[r.id] || defaults[r.type])[pending.choice]}</p><p>Simulation only · No real transaction</p><div class="quick">${btn("confirm", modes[r.type], "btn")}${link("s/" + r.id, t("Change", "மாற்று"))}</div></div>`;
  }
  if (demo && route === "result" && state.activity[i])
    return `<h1>${t("Sample confirmation", "மாதிரி உறுதிப்படுத்தல்")}</h1><div class="panel" style="white-space:pre-line">${esc(sample(state.activity[i]))}</div><div class="quick">${btn("receipt/" + i, t("Download sample", "பதிவிறக்குக"), "btn")}${link("activity", activity())}</div>`;
  if (demo && route === "activity")
    return (
      "<h1>" +
      activity() +
      "</h1><p>Only simulated actions on this device appear here.</p>" +
      state.activity
        .map(
          (x, j) =>
            '<div class="line">' +
            link("result/" + j, x.ref + " · " + name(records[x.id])) +
            "</div>",
        )
        .reverse()
        .join("") +
      '<div class="quick">' +
      btn("reset", "Clear sample activity") +
      "</div>"
    );
  return topics([0, 1, 2, 3, 4, 5]);
}
function route() {
  const [page, id, q] = location.hash.slice(1).split("/");
  let term = "";
  try {
    term = decodeURIComponent(q || "");
  } catch {}
  return [page, +id, term];
}
function render(keep = false) {
  const [page, i, q] = route();
  shell();
  main.innerHTML =
    !page || page === "home"
      ? home()
      : `<div class="wrap page">${link("home", t("Home", "முகப்பு"))}${view(page, i, q)}</div>`;
  document.title =
    (main.querySelector("h1")?.textContent || "Services") + " · Tamil Nadu";
  if (!keep) {
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }
}
function download(file, body) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob(["\ufeff" + body], { type: "text/plain;charset=utf-8" }),
  );
  a.download = file;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
document.addEventListener("click", (e) => {
  const action = e.target.closest("[data-action]")?.dataset.action;
  if (!action) {
    if (!e.target.closest(".search") && $(".suggest"))
      $(".suggest").innerHTML = "";
    return;
  }
  const [k, v] = action.split("/"),
    i = +v;
  if (k === "csv")
    return download(
      "Tamil-Nadu-Websites.csv",
      [
        "Name,Tamil,Category,Website,Route",
        ...records.map((r) =>
          [
            r.name,
            r.ta,
            r.group,
            r.url,
            r.tags === "locator" ? "Locator" : "Provider",
          ]
            .map((x) => '"' + x.replaceAll('"', '""') + '"')
            .join(","),
        ),
      ].join("\r\n"),
    );
  if (k === "lang") state.ta = !state.ta;
  if (k === "save")
    state.saved = state.saved.includes(i)
      ? state.saved.filter((n) => n !== i)
      : [...state.saved, i];
  if (k === "clear")
    plans[i][2].forEach((id) => delete state.done[i + "-" + id]);
  if (demo && k === "confirm" && pending) {
    state.activity.push({
      ...pending,
      ref: "DEMO-" + (1001 + state.activity.length),
    });
    pending = null;
    save();
    location.hash = "result/" + (state.activity.length - 1);
    return;
  }
  if (demo && k === "reset") state.activity = [];
  if (demo && k === "receipt")
    return download("sample.txt", sample(state.activity[i]));
  save();
  render(true);
});
document.addEventListener("submit", (e) => {
  e.preventDefault();
  if (e.target.id === "trial" && demo) {
    pending = { id: route()[1], choice: +new FormData(e.target).get("choice") };
    location.hash = "review";
    return;
  }
  location.hash =
    "all/-1/" + encodeURIComponent($(".search input").value.trim());
});
document.addEventListener("input", (e) => {
  if (e.target.type === "search")
    $(".suggest").innerHTML = e.target.value.trim()
      ? search(e.target.value)
          .slice(0, 5)
          .map((r) =>
            link(
              "s/" + r.id,
              name(r) + " · " + groupName(groups.indexOf(r.group)),
            ),
          )
          .join("")
      : "";
});
document.addEventListener("change", (e) => {
  if (e.target.dataset.step) {
    state.done[e.target.dataset.step] = e.target.checked;
    save();
  }
  if (e.target.tagName === "SELECT")
    location.hash =
      "all/" +
      e.target.value +
      "/" +
      encodeURIComponent($(".search input").value);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $(".suggest")) $(".suggest").innerHTML = "";
});
$(".skip").onclick = (e) => {
  e.preventDefault();
  main.focus();
};
window.addEventListener("hashchange", () => render());
render();
