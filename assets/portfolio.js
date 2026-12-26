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
  const current =
    visible.find(
      (link) => link.hash === location.hash && one(link.hash).offsetTop === one(last.hash).offsetTop,
    ) ?? last;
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

// Every preview and expanded sheet uses the same synthetic inputs as the live demo.
function reportData(project, index) {
  const d = salesReport("Daily");
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const rows = aging.map(([name, , balance]) => [name, balance]);
  const counts = (names) =>
    names.map((name) => [name, accounts.filter((a) => segment(a).name === name).length]);
  const priority = ["High", "Medium", "Low"].map((name) => [
    name,
    tasks.filter((t) => t[5] === name).length,
  ]);
  let sheet;
  switch (project.id) {
    case "executive":
      sheet =
        index === 0
          ? {
              title: "Business overview",
              metrics: [
                ["Sales today", money(d.actual)],
                ["Payments", money(payments)],
                ["Receivables", money(outstanding)],
              ],
              trend: ["Daily sales · THB", d.labels.map((l) => l.slice(0, 2)), d.values],
              ring: [
                "Invoice status",
                [
                  ["Not due", outstanding - overdue],
                  ["Overdue", overdue],
                ],
              ],
              bars: ["Balance by invoice age", rows, true],
              description: `Sales rose ${d.change}% from the previous day. Of the ${money(overdue)} overdue, ${money(aging[1][2])} is 1–30 days late.`,
            }
          : {
              title: "Receivables & stock",
              metrics: [
                ["Open invoices", sum(aging.map((r) => r[1]))],
                ["Past due", money(overdue)],
                ["Over 90 days", money(aging.at(-1)[2])],
              ],
              bars: ["Past-due balance · THB", rows.slice(1), true],
              ring: ["Stock availability", inventory],
              grid: ["Open invoices by age", aging.map((r) => [r[0], r[1]])],
              description: actions.join(" "),
            };
      break;
    case "sales": {
      const period = project.pages[index];
      const s = salesReport(period);
      const mix = ["Retail", "Wholesale", "Online"].map((name, i) => [name, s.mix[i]]);
      const periodLabels =
        period === "Weekly"
          ? s.labels.map((l) => l.split("–")[0])
          : period === "Daily"
            ? s.labels.map((l) => l.slice(0, 2))
            : s.labels;
      sheet = {
        title: period + " sales",
        date: s.date.split(" ·")[0],
        metrics: [
          ["Revenue", money(s.actual)],
          ["Sales target", money(s.goal)],
          ["Attainment", s.attainment + "%"],
        ],
        trend: ["Revenue vs. target · THB", periodLabels, s.values, s.goal],
        ring: ["Sales mix", mix, true],
        bars: ["Sales by segment", mix, true],
        description: `Revenue was ${s.direction} ${s.change}% from ${s.comparison}. Sales finished ${money(Math.abs(s.actual - s.goal))} ${s.actual >= s.goal ? "above" : "below"} target. Retail led at ${money(s.mix[0])}.`,
      };
      break;
    }
    case "retention": {
      const field = index ? "spend" : "orders";
      const series = months.map((_, i) => sum(accounts.map((a) => a[field][i])));
      const segments = counts(["Inactive", "Slowing", "Steady"]);
      sheet = {
        title: index ? "Spending trends" : "Retention analysis",
        metrics: index
          ? [
              ["May spend", money(series[4])],
              ["June spend", money(series[5])],
              ["Active buyers", accounts.filter((a) => a.spend[5] > 0).length],
            ]
          : [
              ["Accounts", accounts.length],
              ["Inactive", segments[0][1]],
              ["Slowing", segments[1][1]],
            ],
        trend: [index ? "Monthly spend · THB" : "Monthly orders", months, series],
        ring: [
          index ? "June spend" : "Account segments",
          index ? accounts.filter((a) => a.spend[5] > 0).map((a) => [a.id, a.spend[5]]) : segments,
          Boolean(index),
        ],
        bars: [
          index ? "Spending by account · June" : "Days since last purchase",
          accounts.map((a) => [a.id, index ? a.spend[5] : a.idle]),
          Boolean(index),
        ],
        description: index
          ? `June spend fell from ${money(series[4])} to ${money(series[5])}. R-308 increased spending while R-205 and R-523 spent less.`
          : "The prototype flags accounts after 45 days without a purchase. R-412 and R-101 cross that threshold. These flags suggest who to contact next.",
      };
      break;
    }
    case "follow-up": {
      const due = ["24 Jun", "28 Jun", "30 Jun", "3 Jul", "6 Jul"].map((date) => [
        date,
        tasks.filter((row) => row[4] === date).length,
      ]);
      sheet = {
        title: index ? "Action list" : "Follow-up priorities",
        metrics: [
          ["Open items", tasks.length],
          ["High priority", priority[0][1]],
          ["Due today", due[2][1]],
        ],
        bars: ["Actions by due date", due],
        ring: ["Priority mix", priority],
        grid: ["Pending actions", tasks.map((t) => [t[0], t[3], t[4], t[5]])],
        detail: index ? tasks : null,
        description: index
          ? "A-104 needs a payment date and B-218 needs a response on pricing. Check both before moving to today’s orders."
          : "Two actions are overdue, two are due today and two are scheduled for July. The list ranks the overdue actions first.",
      };
      break;
    }
    case "auth":
      sheet = {
        title: index ? "Failed identity check" : "Sign-in workflow",
        flow: [
          "Sign-in page",
          "Google Sign-In",
          "Identity check",
          index ? "Access denied" : "Session started",
          index ? "Offer retry" : "Open account",
        ],
        description: index
          ? "A failed check keeps the visitor signed out and offers a way to retry."
          : "A successful identity check starts a session and opens the account. This illustration has no account connection.",
      };
      break;
  }
  const pairs = (rows) => rows.map((row) => row.join(" ")).join(", ");
  const values = [];
  if (sheet.flow) values.push(sheet.flow.join(", "));
  if (sheet.metrics) values.push(pairs(sheet.metrics));
  if (sheet.trend) {
    const [title, labels, series] = sheet.trend;
    values.push(title + " — " + pairs(labels.map((name, i) => [name, series[i]])));
  }
  for (const series of [sheet.bars, sheet.ring, sheet.grid].filter(Boolean)) {
    values.push(series[0] + " — " + pairs(series[1]));
  }
  sheet.values = values.join(". ");
  return sheet;
}

function reportGraphic(project, index) {
  const s = reportData(project, index);
  const ink = "#192b46",
    muted = "#53667d",
    accent = "var(--accent)";
  const palette = [accent, "var(--secondary)", "#f2ab48", "#7889a8", "#de7068"];
  const box = (x, y, w, h, fill = "#fff", r = 9) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${r}"/>`;
  const label = (x, y, text, size = 18, color = ink, weight = 600, anchor = "start") =>
    `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}">${text}</text>`;
  const rule = (x, y, w) => box(x, y, w, 1, "#dbe4ee", 0);
  const groupAt = (x, y, content) => `<g transform="translate(${x} ${y})">${content}</g>`;
  const panel = (title, w, h) => box(0, 0, w, h) + label(18, 30, title, 20, ink, 800);
  const drawTrend = ([title, names, data, goal]) => {
    const max = Math.max(...data, goal || 0);
    const y = (v) => 205 - (146 * v) / max;
    const x = (i) => 82 + (i * 400) / (data.length - 1);
    const points = data.map((v, i) => [x(i), y(v)].join(",")).join(" ");
    let out = panel(title, 530, 242);
    for (let i = 0; i <= 2; i++) {
      const v = (max * i) / 2;
      out += rule(59, y(v), 450) + label(53, y(v) + 5, v > 999 ? amount(v) : v, 14, muted, 600, "end");
    }
    if (!goal) out += `<polygon points="82,205 ${points} 482,205" fill="${accent}" opacity=".12"/>`;
    data.forEach((v, i) => {
      if (goal)
        out += box(
          x(i) - 19,
          y(v),
          38,
          205 - y(v),
          i === data.length - 1 ? accent : "var(--secondary)",
          3,
        );
      out += label(x(i), 227, names[i], 16, muted, 600, "middle");
    });
    if (goal)
      out += `<path d="M59 ${y(goal)}h450" stroke="#cf712b" stroke-width="3.5" stroke-dasharray="9 5"/>`;
    else
      out +=
        `<polyline points="${points}" fill="none" stroke="${accent}" stroke-width="5" stroke-linejoin="round"/>` +
        data
          .map(
            (v, i) =>
              `<circle cx="${x(i)}" cy="${y(v)}" r="6.5" fill="white" stroke="${accent}" stroke-width="4"/>`,
          )
          .join("");
    return out;
  };
  const drawRing = ([title, rows, currency]) => {
    const total = sum(rows.map((r) => r[1]));
    let position = 0;
    let out = panel(title, 382, 242);
    rows.forEach(([key, value], i) => {
      const pct = (value * 100) / total;
      out += `<circle cx="99" cy="136" r="64" fill="none" stroke="${palette[i]}" stroke-width="30" pathLength="100" stroke-dasharray="${Math.max(0, pct - 0.42)} 100" stroke-dashoffset="-${position}" transform="rotate(-90 99 136)"/>`;
      position += pct;
      const y = 137 + (i - (rows.length - 1) / 2) * 46;
      out +=
        box(202, y - 13, 12, 12, palette[i], 3) +
        label(222, y - 1, key, 17, muted) +
        label(222, y + 18, Math.round(pct * 10) / 10 + "%", 17, ink, 800);
    });
    return (
      out +
      label(99, 141, currency || total > 10000 ? amount(total) : total, 23, ink, 800, "middle") +
      label(99, 161, currency || total > 10000 ? "THB" : "Total", 14, muted, 650, "middle")
    );
  };
  const drawBars = ([title, rows, currency], wide) => {
    const w = wide ? 924 : 530,
      h = wide ? 148 : 242;
    const max = Math.max(...rows.map((r) => r[1]));
    let out = panel(title, w, h);
    rows.forEach(([key, v], i) => {
      const top = 43 + ((i + 0.5) * (h - 52)) / rows.length;
      out +=
        label(17, top + 5, key, 16, muted) +
        box(135, top - 6, w - 250, 12, "#edf1f7", 3) +
        box(135, top - 6, ((w - 250) * v) / max, 12, palette[i % palette.length], 3) +
        label(w - 18, top + 5, currency ? money(v) : v, 16, ink, 780, "end");
    });
    return out;
  };
  const drawGrid = ([title, rows]) =>
    panel(title, 924, 148) +
    rows
      .map((row, i) => {
        const split = rows.length === 6 ? 3 : rows.length;
        const x = 18 + (i % split) * (894 / split);
        const y = rows.length === 6 ? 44 + Math.floor(i / 3) * 49 : 55;
        return groupAt(
          x,
          y,
          box(0, 0, 884 / split - 6, rows.length === 6 ? 43 : 72, "var(--wash)", 5) +
            label(11, rows.length === 6 ? 27 : 26, row[0], 16, muted) +
            label(
              rows.length === 6 ? 98 : 11,
              rows.length === 6 ? 27 : 58,
              row[1],
              rows.length === 6 ? 16 : 24,
              accent,
              800,
            ),
        );
      })
      .join("");
  let content = box(0, 0, 960, 592, "var(--wash)", 0) + box(0, 0, 960, 75, accent, 0);
  content +=
    [13, 22, 34].map((h, i) => box(24 + i * 12, 54 - h, 9, h, "#fff", 1)).join("") +
    label(76, 49, s.title, 33, "white", 800);
  content += label(935, 46, s.flow ? "Illustration" : s.date || reportDate, 19, "white", 650, "end");
  if (s.flow) {
    content +=
      box(18, 94, 924, 437) + label(480, 145, "Generic authentication flow", 28, ink, 800, "middle");
    s.flow.forEach((name, i) => {
      const x = 115 + 182 * i;
      if (i < 4)
        content += `<path d="M${x + 40} 261h100l-10 -9m10 9-10 9" stroke="#9aabc3" fill="none" stroke-width="4"/>`;
      content +=
        `<circle cx="${x}" cy="261" r="39" fill="${i >= 3 && index ? "#a34321" : accent}"/>` +
        label(x, 271, i + 1, 30, "white", 800, "middle") +
        label(x, 334, name, 20, ink, 720, "middle");
    });
    content +=
      box(67, 405, 826, 70, "var(--wash)") +
      label(
        480,
        449,
        index ? "No session created · Retry available" : "Identity verified · Access granted",
        24,
        accent,
        750,
        "middle",
      );
  } else {
    content += s.metrics
      .map(([key, value], i) =>
        groupAt(
          18 + 312 * i,
          90,
          box(0, 0, 300, 87) +
            box(0, 10, 5, 66, accent, 2) +
            label(18, 27, key, 18, muted) +
            label(18, 67, value, 33, ink, 800),
        ),
      )
      .join("");
    if (s.detail) {
      content += box(18, 190, 924, 388);
      const columns = [40, 183, 419, 645, 800];
      ["Account", "Status", "Pending action", "Due", "Priority"].forEach(
        (v, i) => (content += label(columns[i], 228, v, 19, accent, 800)),
      );
      s.detail.forEach((row, i) => {
        const y = 273 + i * 49;
        content +=
          rule(36, y - 31, 885) +
          [0, 1, 3, 4, 5]
            .map((key, j) => label(columns[j], y, row[key], 18, j === 4 ? accent : ink, 650))
            .join("");
      });
    } else {
      content += groupAt(18, 190, s.trend ? drawTrend(s.trend) : drawBars(s.bars, false));
      content += groupAt(560, 190, drawRing(s.ring));
      content += groupAt(18, 444, s.grid ? drawGrid(s.grid) : drawBars(s.bars, true));
    }
  }
  return `<svg viewBox="0 0 960 628" aria-hidden="true" class="report-image" font-family="Manrope,Arial,sans-serif">${content}${box(0, 592, 960, 36, "var(--wash)", 0)}${label(19, 617, s.flow ? "Illustration only" : "Synthetic data", 16, muted, 700)}${label(939, 617, project.pages[index], 16, muted, 700, "end")}</svg>`;
}

// Project gallery. Keep the original articles readable when scripting is unavailable.
const gallery = one("#analyst-gallery");
const viewer = one("#report-viewer");
const body = one(".viewer-body", viewer);
const pages = one(".report-pages", viewer);
const closeButton = one(".close-viewer", viewer);
const categories = ["All", "Power BI style", "Customer analytics", "Web"];
const projects = [
  {
    id: "executive",
    category: 1,
    title: "Executive BI Overview",
    theme: "ocean",
    description:
      "Daily sales, payments and stock levels alongside a breakdown of unpaid invoices by age.",
    finding: `${money(overdue)} of ${money(outstanding)} outstanding is past due.`,
    tags: ["SQL", "Python", "MySQL", "n8n"],
    pages: ["Overview", "Receivables"],
  },
  {
    id: "sales",
    category: 1,
    title: "Sales Performance",
    theme: "jade",
    description: "Sales against targets by day, week and month, with a breakdown by customer segment.",
    finding: `The last week of June closed ${money(salesReport("Weekly").goal - salesReport("Weekly").actual)} below target.`,
    tags: ["SQL", "Python", "Excel", "n8n"],
    pages: ["Monthly", "Weekly", "Daily"],
  },
  {
    id: "retention",
    category: 2,
    title: "Customer Retention",
    theme: "plum",
    description:
      "A prototype that groups customers by purchase frequency, changes in spending and inactivity.",
    finding: `${accounts.filter((a) => segment(a).name === "Inactive").length} of ${accounts.length} accounts have gone at least 45 days without a purchase.`,
    tags: ["Segmentation", "Purchase history"],
    pages: ["Segments", "Spending"],
  },
  {
    id: "follow-up",
    category: 2,
    title: "Customer Follow-up",
    theme: "amber",
    description:
      "A prioritized view of open orders, quotations and customer requests with recommended next steps.",
    finding: `${tasks.filter((t) => t[5] === "High").length} of ${tasks.length} actions are overdue, including an invoice and a quotation.`,
    tags: ["Python", "SQL", "AI-assisted analysis"],
    pages: ["Priorities", "Action list"],
  },
  {
    id: "auth",
    category: 3,
    title: "Website Authentication",
    theme: "slate",
    description:
      "A walkthrough of login improvements, Google Sign-In support and the steps after a failed check.",
    finding: "A failed identity check leaves the user signed out and offers a retry.",
    tags: ["Frontend", "Google Sign-In"],
    pages: ["Sign-in", "Failed check"],
  },
];

const disclaimer = one("#executive .demo-label").textContent.trim();
const labels = ["", "Power BI style", "Customer analytics", "Web development"];
for (const project of projects) {
  project.article = one("#" + project.id);
  project.article.hidden = true;
  project.screens = project.pages.map((_, i) => reportGraphic(project, i));
}
const filterBar = one(".project-filters", gallery);
const deck = one(".project-cards", gallery);
const viewIcon =
  '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6"/></svg>';
filterBar.innerHTML = categories
  .map(
    (label, i) =>
      `<button type="button" aria-pressed="${!i}">${label} <span>(${projects.filter((p) => !i || p.category === i).length})</span></button>`,
  )
  .join("");
deck.innerHTML = projects
  .map(
    (p) => `<article class="analysis-card ${p.theme}" aria-labelledby="title-${p.id}">
<button type="button" class="report-cover" aria-label="Preview ${p.title}" aria-haspopup="dialog">${p.screens[0]}<span>${viewIcon} ${p.pages.length} pages</span></button>
<div class="report-info">
<small>${labels[p.category]}${p.id === "retention" ? " · In development" : ""}</small>
<h3 id="title-${p.id}">${p.title}</h3>
<p>${p.description}</p>
<p class="takeaway">${p.id !== "auth" ? "<strong>Sample insight</strong> " : ""}${p.finding}</p>
<div class="tools-used">${p.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
<div class="report-links"><a class="open-report" href="#${p.id}" aria-haspopup="dialog">${p.id === "auth" ? "View workflow" : "View dashboard"}</a>
<button type="button" class="read-case" aria-haspopup="dialog">Case study</button></div></div></article>`,
  )
  .join("");

const cards = all(".analysis-card", deck);
const filters = all("button", filterBar);
function chooseFilter(index) {
  filters.forEach((button, i) => button.setAttribute("aria-pressed", String(index === i)));
  cards.forEach((element, i) => (element.hidden = Boolean(index && projects[i].category !== index)));
}
filters.forEach((button, i) => (button.onclick = () => chooseFilter(i)));
gallery.hidden = false;

let current = null;
let pageIndex = 0;
let opener = null;
let priorHash = "";
function changePage(index) {
  const { article, screens } = current;
  const names = [...current.pages, "Interactive demo", "Case study"];
  pageIndex = (index + names.length) % names.length;
  const interactive = pageIndex === screens.length;
  const study = pageIndex === screens.length + 1;
  const isReport = !interactive && !study;
  one(".viewer-position", viewer).textContent = isReport
    ? `Page ${pageIndex + 1} of ${screens.length} · ${names[pageIndex]}`
    : names[pageIndex];
  one(".sheet", viewer).hidden = !isReport;
  one(".sheet", viewer).classList.remove("zoomed");
  if (isReport) {
    const sheet = one(".sheet", viewer);
    const { description, values } = reportData(current, pageIndex);
    sheet.innerHTML = `<div class="demo-label">${disclaimer}</div><div class="graphic-frame"><button type="button" class="sheet-zoom" aria-label="Zoom report" aria-pressed="false">${screens[pageIndex]}</button></div>
    <div class="graphic-note"><p>${description}</p><span class="sr">${values}</span><button type="button" class="open-demo">Try the filters</button></div>`;
    const zoom = one(".sheet-zoom", sheet);
    if (current.id === "auth") one(".open-demo", sheet).textContent = "Try the workflow";
    zoom.onclick = () => zoom.setAttribute("aria-pressed", String(sheet.classList.toggle("zoomed")));
    one(".open-demo", sheet).onclick = () => {
      changePage(screens.length);
      body.focus();
    };
  }
  article.hidden = isReport;
  one(".demo", article).hidden = !interactive;
  one(".case", article).hidden = !study;
  one(".case", article).open = study;
  if (interactive) {
    // Match the page the visitor just explored when switching into the live controls.
    const index = current.lastReport || 0;
    const selected = {
      sales: current.pages[index],
      executive: index ? "Overdue only" : "All invoices",
      auth: index ? "Failed check" : "Successful sign-in",
    }[current.id];
    if (selected)
      all(".filters button", article)
        .find((b) => b.textContent === selected)
        ?.click();
  }
  if (isReport) current.lastReport = pageIndex;
  all("button", pages).forEach((button, i) => {
    if (i === pageIndex) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  body.scrollTop = 0;
}
function openProject(project, study = false, trigger = null) {
  if (current) closeProject(false);
  current = project;
  project.lastReport = 0;
  opener = trigger;
  viewer.className = project.theme;
  one("#report-name", viewer).textContent = project.title;
  body.innerHTML = '<div class="sheet"></div>';
  body.append(project.article);
  pages.innerHTML = [...project.pages, "Interactive demo", "Case study"]
    .map(
      (name, i) =>
        `<button type="button" aria-label="${name}"><span>${project.screens[i] || ""}</span>${name}</button>`,
    )
    .join("");
  all("button", pages).forEach((button, i) => (button.onclick = () => changePage(i)));
  changePage(study ? project.screens.length + 1 : 0);
  if (trigger) {
    priorHash = location.hash;
    history.replaceState(null, "", "#" + project.id);
  } else priorHash = "#projects";
  viewer.showModal();
  closeButton.focus({ preventScroll: true });
}
function closeProject(restore = true) {
  if (!current) return;
  const { article } = current;
  article.hidden = true;
  viewer.close();
  viewer.after(article);
  body.replaceChildren();
  if (restore) {
    history.replaceState(null, "", priorHash || location.pathname + location.search);
    (opener || one(".open-report", cards[projects.indexOf(current)])).focus({ preventScroll: true });
  }
  current = null;
}
cards.forEach((element, i) => {
  for (const button of all("button, a", element)) {
    button.onclick = (e) => {
      if (button.tagName === "A" && (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)) return;
      e.preventDefault();
      openProject(projects[i], button.classList.contains("read-case"), button);
    };
  }
});
closeButton.onclick = () => closeProject();
viewer.oncancel = (e) => {
  e.preventDefault();
  closeProject();
};
viewer.onclick = (e) => {
  if (e.target === viewer) closeProject();
};
one(".previous-page", viewer).onclick = () => changePage(pageIndex - 1);
one(".next-page", viewer).onclick = () => changePage(pageIndex + 1);
viewer.onkeydown = (e) => {
  if (e.altKey || e.metaKey || e.ctrlKey || e.target.closest(".zoomed")) return;
  const next = { ArrowLeft: pageIndex - 1, ArrowRight: pageIndex + 1, Home: 0, End: -1 }[e.key];
  if (next === undefined) return;
  e.preventDefault();
  changePage(next);
  one('[aria-current="page"]', pages).focus({ preventScroll: true });
};
function syncProject() {
  const target = projects.find((p) => location.hash === "#" + p.id);
  if (current) closeProject(false);
  if (target) {
    if (cards[projects.indexOf(target)].hidden) chooseFilter(0);
    gallery.scrollIntoView({ block: "start" });
    openProject(target);
  }
  trackSection();
}
syncProject();
addEventListener("hashchange", syncProject);
