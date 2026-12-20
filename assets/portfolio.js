import {
  money,
  amount,
  sum,
  reportDate,
  periods,
  salesReport,
  aging,
  outstanding,
  overdue,
  payments,
  inventory,
  actions,
  tasks,
  accounts,
  segment,
} from "./examples.js";

const one = (selector, parent = document) => parent.querySelector(selector);
const all = (selector, parent = document) => [...parent.querySelectorAll(selector)];
const tabs = all("#choices a");
const menu = one("#menu");
const toggle = one("#menu-toggle");
function openMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  menu.classList.toggle("open", open);
  if (open) one("a", menu).focus();
}
toggle.hidden = false;
toggle.onclick = () => openMenu(!menu.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!toggle.contains(e.target)) openMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("open")) {
    openMenu(false);
    toggle.focus();
  }
});
document.addEventListener("focusin", (e) => {
  if (!e.target.closest("nav")) openMenu(false);
});
matchMedia("(max-width: 960px)").addEventListener("change", () => openMenu(false));

const navLinks = all("#menu a");
function trackSection() {
  const visible = navLinks.filter((a) => one(a.hash).getBoundingClientRect().top <= innerHeight * 0.32);
  const last = visible.at(-1);
  // Skills and education share a row on wider screens.
  const current = visible.find((link) => link.hash === location.hash &&
    one(link.hash).offsetTop === one(last.hash).offsetTop) ?? last;
  const bottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 5;
  for (const link of navLinks) {
    if (bottom ? link.hash === "#contact" : link === current)
      link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
addEventListener("scroll", trackSection, { passive: true });
addEventListener("resize", trackSection);
trackSection();

const copy = one("#copy");
const status = one("#copy-status");
let timeout;
copy.hidden = false;
copy.onclick = async () => {
  clearTimeout(timeout);
  try {
    await navigator.clipboard.writeText(one(".email").textContent);
    status.textContent = "Copied";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(one(".email"));
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = "Email selected. Use Copy.";
  }
  timeout = setTimeout(() => (status.textContent = ""), 3500);
};

// All HTML below is composed exclusively from fixed local examples.
const stats = (items) =>
  `<dl class="stats">${items.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}</dl>`;
const group = (title, labels, selected) =>
  `<div role="group" class="filters" aria-label="${title}">${labels.map((label) => `<button type="button" aria-pressed="${label === selected}">${label}</button>`).join("")}</div>`;
const head = (title, sub, controls = "") =>
  `<div class="toolbar"><div><h4>${title}</h4><p>${sub}</p></div>${controls}</div>`;
const card = (title, html, cls = "") => `<div class="tile ${cls}"><h5>${title}</h5>${html}</div>`;
const email = (subject, text) =>
  `<details class="email-preview"><summary>Preview automated email</summary><div><strong>${subject}</strong><p>${text}</p><small>Example only · No email is sent</small></div></details>`;
const bar = (name, value, scale, label = money(value)) =>
  `<div class="bar"><span>${name}</span><span class="rail"><span style="width:${(100 * value) / scale}%"></span></span><strong>${label}</strong></div>`;
const table = (caption, fields, rows, cls = "") =>
  `<table class="${cls}"><caption class="sr">${caption}</caption><thead><tr>${fields.map((field) => `<th scope="col">${field}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((val, i) => (i === 0 ? `<th scope="row">${val}</th>` : `<td data-label="${fields[i]}">${val}</td>`)).join("")}</tr>`).join("")}</tbody></table>`;
const badge = (level) => `<span class="badge ${level}">${level}</span>`;
const list = (lines) => `<ul>${lines.map((line) => `<li>${line}</li>`).join("")}</ul>`;

// Coordinates share a zero baseline. Each data point has a native keyboard control.
function lineChart(labels, values, id, goal = 0, currency = true) {
  const max = Math.max(goal, ...values);
  const step = !currency ? 2 : max > 500000 ? 200000 : max > 100000 ? 50000 : 10000;
  const ceiling = Math.ceil(max / step) * step;
  const y = (v) => 140 - (126 * v) / ceiling;
  const x = (i) => (100 * i) / (values.length - 1);
  const value = (v) => (currency ? money(v) : v + (v === 1 ? " order" : " orders"));
  const points = values.map((v, i) => x(i) * 4 + "," + y(v)).join(" ");
  const guides = [0, ceiling / 2, ceiling];
  return `<figure class="chart">
 <figcaption><span class="legend">${currency ? "Revenue · THB" : "Purchases"}</span>${goal ? '<span class="legend target">Target</span>' : ""}<output>${labels.at(-1)} · ${value(values.at(-1))}</output></figcaption>
 <div class="plot">
 ${guides.map((v) => `<div class="guide" style="top:${y(v) / 1.4}%"><span>${v && currency ? amount(v) : v}</span></div>`).join("")}
 <svg viewBox="0 0 400 140" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="#3d74ff" stop-opacity=".26"/><stop offset="1" stop-color="#3d74ff" stop-opacity=".015"/></linearGradient></defs>
 <polygon points="0,140 ${points} 400,140" fill="url(#${id})"/>
 ${goal ? `<path d="M0 ${y(goal)}H400" stroke="#108266" stroke-dasharray="6 4" stroke-width="2"/>` : ""}
 <polyline points="${points}" fill="none" stroke="#2755dc" stroke-width="3" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>
 ${labels.map((label, i) => `<button type="button" aria-label="${label} · ${value(values[i])}" aria-pressed="${i === labels.length - 1}" class="dot" style="left:${x(i)}%;top:${y(values[i]) / 1.4}%"></button><span class="tick" style="left:${x(i)}%">${label.replace(/–.+/, "").split(" ")[0]}</span>`).join("")}
 </div></figure>`;
}
function executive() {
  const d = salesReport("Daily");
  return (
    head(
      "Executive overview",
      reportDate + " · THB",
      group("Receivables view", ["All invoices", "Overdue only"], "All invoices"),
    ) +
    stats([
      ["Sales today", money(d.actual)],
      ["Payments received", money(payments)],
      ["Outstanding", money(outstanding)],
      ["Overdue", money(overdue)],
    ]) +
    `<div class="tiles">${card("Sales performance", lineChart(d.labels, d.values, "sales-week"))}<div class="tile" id="receivables" aria-live="polite"></div>
 ${card("Invoice aging", `<div id="aging"></div>`)}
 ${card("Inventory summary", inventory.map(([name, n]) => bar(name, n, sum(inventory.map((i) => i[1])), n + " SKUs")).join(""))}
 ${card("Management actions", list(actions), "span")}
 </div>` +
    email(
      "Daily briefing · " + reportDate,
      `Sales totaled ${money(d.actual)} today and payments received totaled ${money(payments)}. Of ${money(outstanding)} outstanding, ${money(overdue)} is overdue. ${actions.join(" ")}`,
    )
  );
}
function updateAging(mode) {
  const rows = mode === "Overdue only" ? aging.slice(1) : aging;
  const balance = sum(rows.map((r) => r[2]));
  one("#receivables").innerHTML =
    `<h5>${mode === "Overdue only" ? "Overdue" : "Outstanding"} receivables</h5><p>${money(balance)} across ${sum(rows.map((r) => r[1]))} invoices</p>` +
    rows.map(([label, , n]) => bar(label, n, balance)).join("");
  one("#aging").innerHTML = table(
    "Invoice aging in Thai baht",
    ["Age", "Invoices", "Balance"],
    rows.map(([label, n, val]) => [label, n, money(val)]),
  );
}
function sales(period) {
  const { labels, values, goal, mix, date, actual, previous, attainment, change, direction, comparison } =
    salesReport(period);
  const summary = `Revenue reached ${money(actual)}, ${direction} ${change}% from ${comparison}. That’s ${attainment}% of the ${money(goal)} target, ${money(Math.abs(actual - goal))} ${actual >= goal ? "above" : "below"} plan.`;
  return (
    `<p class="period">${date}</p>` +
    stats([
      ["Sales", money(actual)],
      ["Target", money(goal)],
      ["Target reached", attainment + "%"],
      ["Previous period", money(previous)],
    ]) +
    `<div class="tiles">${card("Revenue vs. target", lineChart(labels, values, "sales-trend", goal))}${card("Customer segment sales", ["Retail", "Wholesale", "Online"].map((s, i) => bar(s, mix[i], actual)).join(""))}</div>
 <p class="insight">${summary}</p>` +
    email(
      period + " sales performance · " + date,
      summary +
        " Retail accounted for " +
        money(mix[0]) +
        ", wholesale " +
        money(mix[1]) +
        " and online " +
        money(mix[2]) +
        ".",
    )
  );
}
function follow(priority) {
  const rows = tasks
    .filter((row) => priority === "All" || row[5] === priority)
    .map(([id, state, last, pending, due, risk, next]) => [
      id,
      state,
      last,
      pending,
      risk === "High" ? `<span class="late">${due} · Overdue</span>` : due,
      badge(risk),
      next,
    ]);
  return (
    `<p class="period">${rows.length} actions · ${priority === "All" ? "All priorities" : priority + " priority"}</p>` +
    table(
      "Customer actions by priority",
      [
        "Account",
        "Status",
        "Last activity",
        "Pending action",
        "Due date",
        "Risk",
        "Recommended follow-up",
      ],
      rows,
      "tasks",
    )
  );
}
function retention(id) {
  const a = accounts.find((item) => item.id === id);
  const seg = segment(a);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  return (
    `<div class="period">${a.id} · ${seg.name} · ${badge(seg.risk + "")} risk</div>` +
    stats([
      ["Last purchase", a.last],
      ["Inactive for", a.idle + " days"],
      ["May spend", money(a.spend[4])],
      ["June spend", money(a.spend[5])],
    ]) +
    `<div class="tiles">${card("Monthly order frequency", lineChart(months, a.orders, "activity", 0, false))}${card(
      "Purchase history",
      table(
        "Activity by month",
        ["Month", "Orders", "Spend"],
        months.map((m, i) => [m, a.orders[i], money(a.spend[i])]),
      ),
    )}
 ${card("Suggested follow-up", `<p>${a.activity} ${seg.next}</p>`, "span")}</div>
 <p class="insight">Example rules group accounts as inactive after 45 days without a purchase, slowing when orders or spend fall month over month, and steady otherwise. These flags prompt a review and do not predict customer loss.</p>`
  );
}
function auth(path) {
  const valid = path === "Successful sign-in";
  return `<ol class="auth-flow">${["Open sign-in page", "Choose Google Sign-In", "Verify identity response", valid ? "Start a session" : "Deny access", valid ? "Open account" : "Offer a retry"].map((label) => `<li>${label}</li>`).join("")}</ol><p>${valid ? "A valid response lets the application start a session and show the account page." : "If the check fails, the user stays signed out and can try again. The example does not request credentials."}</p>`;
}

function setup(id, title, sub, labels, render) {
  const root = one("#" + id + " .mount");
  root.innerHTML =
    head(title, sub, group(title, labels, labels[0])) + '<div class="results" aria-live="polite"></div>';
  const update = (label) => {
    one(".results", root).innerHTML = render(label);
  };
  update(labels[0]);
  wire(root, update);
}
function wire(root, update) {
  const buttons = all(".filters button", root);
  for (const b of buttons)
    b.onclick = () => {
      for (const other of buttons) other.setAttribute("aria-pressed", String(other === b));
      const previewOpen = one(".email-preview", root)?.open;
      update(b.textContent);
      if (previewOpen) one(".email-preview", root).open = true;
    };
}
const overview = one("#executive .mount");
overview.innerHTML = executive();
updateAging("All invoices");
wire(overview, updateAging);
setup(
  "sales",
  "Sales performance",
  "Compare revenue across reporting periods",
  Object.keys(periods),
  sales,
);
setup(
  "follow-up",
  "Follow-up priorities",
  reportDate + " · Filter by priority",
  ["All", "High", "Medium", "Low"],
  follow,
);
setup(
  "retention",
  "Customer activity prototype",
  reportDate + " · Choose a sample account",
  accounts.map((a) => a.id),
  retention,
);
setup(
  "auth",
  "Generic sign-in flow",
  "Illustration only · No account connection",
  ["Successful sign-in", "Failed check"],
  auth,
);

function inspectPoint(e) {
  const dot = e.target.closest(".dot");
  if (!dot) return;
  const chart = dot.closest("figure");
  one("output", chart).textContent = dot.getAttribute("aria-label");
  for (const button of all(".dot", chart)) button.setAttribute("aria-pressed", String(button === dot));
}
for (const event of ["pointerover", "focusin", "click"])
  one("#projects").addEventListener(event, inspectPoint);

const choices = one("#choices");
choices.setAttribute("role", "tablist");
tabs.forEach((link, i) => {
  link.id = "select-" + i;
  link.setAttribute("role", "tab");
  link.setAttribute("aria-controls", link.hash.slice(1));
  const panel = one(link.hash);
  panel.setAttribute("role", "tabpanel");
  panel.setAttribute("aria-labelledby", link.id);
  link.onclick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    activate(link, true);
  };
  link.onkeydown = (e) => {
    const next = {
      ArrowRight: (i + 1) % tabs.length,
      ArrowLeft: (i + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
      " ": i,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    tabs[next].focus();
    activate(tabs[next], true);
  };
});
function activate(selected, updateURL) {
  for (const link of tabs) {
    const active = link === selected;
    link.setAttribute("aria-selected", String(active));
    link.tabIndex = active ? 0 : -1;
    one(link.hash).hidden = !active;
  }
  if (updateURL) {
    history.replaceState(null, "", selected.hash);
    const top = choices.getBoundingClientRect().top;
    if (top > innerHeight * 0.48 || top < one(".top").offsetHeight)
      choices.scrollIntoView({ block: "start" });
  }
}
function syncProject() {
  const selected = tabs.find((link) => link.hash === location.hash);
  if (selected || !one('[aria-selected="true"]', choices)) activate(selected || tabs[0], false);
  if (selected) choices.scrollIntoView({ block: "start" });
  trackSection();
}
syncProject();
addEventListener("hashchange", syncProject);
