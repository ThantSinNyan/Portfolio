// Fixed fictional examples. The site has no customer data source or email service.
export const sum = (values) => values.reduce((total, value) => total + value, 0);
export const money = (value) => "฿" + value.toLocaleString("en-US");
export const amount = (value) => Math.round(value / 100) / 10 + "k";
export const reportDate = "30 June 2026";
const labels = ["24 Jun", "25 Jun", "26 Jun", "27 Jun", "28 Jun", "29 Jun", "30 Jun"];
const daily = [35600, 42000, 38300, 47700, 41200, 48900, 52300];
const lastWeek = sum(daily);
// First two days, then four complete seven-day intervals ending June 30.
const month = [70000, 255000, 262000, 279500, lastWeek];
export const periods = {
  Daily: {
    labels,
    values: daily,
    goal: 50000,
    mix: [23300, 17000, 12000],
    date: reportDate,
    comparison: "yesterday",
  },
  Weekly: {
    labels: ["13–19 May", "20–26 May", "27 May–2 Jun", "3–9 Jun", "10–16 Jun", "17–23 Jun", "24–30 Jun"],
    values: [209000, 238000, 227000, ...month.slice(1)],
    goal: 320000,
    mix: [121000, 109000, lastWeek - 230000],
    date: "24–30 June 2026",
    comparison: "the previous week",
  },
  Monthly: {
    labels: ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    values: [786000, 834000, 804000, 918000, 876000, 1035000, sum(month)],
    goal: 1200000,
    mix: [468000, 390000, sum(month) - 858000],
    date: "June 2026 · Month to date",
    comparison: "May",
  },
};
export function salesReport(period) {
  const { values, goal, ...data } = periods[period];
  const actual = values.at(-1);
  const previous = values.at(-2);
  return {
    ...data,
    values,
    goal,
    actual,
    previous,
    attainment: ((actual / goal) * 100).toFixed(1),
    change: ((Math.abs(actual - previous) / previous) * 100).toFixed(1),
    direction: actual >= previous ? "up" : "down",
  };
}
// Days overdue, invoice count and unpaid amount, grouped after reconciliation.
export const aging = [
  ["Not due", 12, 68000],
  ["1–30 days", 7, 34200],
  ["31–60 days", 3, 14500],
  ["61–90 days", 2, 9200],
  ["Over 90 days", 1, 4300],
];
export const outstanding = sum(aging.map((row) => row[2]));
export const overdue = outstanding - aging[0][2];
export const payments = 39700;
export const inventory = [
  ["In stock", 114],
  ["Low stock", 6],
  ["Out of stock", 2],
];
export const actions = [
  "Contact the account with " + money(aging.at(-1)[2]) + " overdue by more than 90 days.",
  "Check replenishment dates for the two out-of-stock items.",
  "Review the six items below their reorder point.",
];
export const tasks = [
  [
    "A-104",
    "Invoice overdue",
    "20 Jun",
    "Confirm payment",
    "24 Jun",
    "High",
    "Call to agree on a payment date.",
  ],
  [
    "B-218",
    "Quote sent",
    "24 Jun",
    "Awaiting reply",
    "28 Jun",
    "High",
    "Check whether pricing needs revision.",
  ],
  [
    "C-315",
    "Order on hold",
    "27 Jun",
    "Verify quantity",
    "30 Jun",
    "Medium",
    "Confirm the order with the buyer.",
  ],
  [
    "D-422",
    "Quote revised",
    "29 Jun",
    "Request approval",
    "30 Jun",
    "Medium",
    "Send the revised terms for review.",
  ],
  [
    "E-502",
    "Order shipped",
    "30 Jun",
    "Check arrival",
    "3 Jul",
    "Low",
    "Follow up after expected delivery.",
  ],
  [
    "F-620",
    "Order complete",
    "30 Jun",
    "Gather feedback",
    "6 Jul",
    "Low",
    "Request feedback on delivery.",
  ],
];
// A prototype for discussing purchase patterns, not a model or a probability.
export const accounts = [
  {
    id: "R-101",
    orders: [6, 5, 6, 3, 1, 0],
    spend: [42000, 36500, 44000, 21800, 7100, 0],
    last: "7 May",
    idle: 54,
    activity: "Requested a delivery update in May.",
  },
  {
    id: "R-205",
    orders: [4, 5, 4, 4, 3, 2],
    spend: [24600, 28500, 26000, 25400, 18100, 11900],
    last: "14 Jun",
    idle: 16,
    activity: "Asked for a revised quote on 19 June.",
  },
  {
    id: "R-308",
    orders: [3, 4, 3, 4, 4, 5],
    spend: [16200, 20700, 16800, 22000, 21300, 24800],
    last: "29 Jun",
    idle: 1,
    activity: "Confirmed an order on 29 June.",
  },
  {
    id: "R-412",
    orders: [2, 4, 2, 2, 0, 0],
    spend: [9100, 17200, 9200, 8600, 0, 0],
    last: "13 Apr",
    idle: 78,
    activity: "Last replied to a check-in on 3 May.",
  },
  {
    id: "R-523",
    orders: [3, 3, 4, 2, 2, 1],
    spend: [17100, 18600, 22000, 12200, 10600, 6400],
    last: "11 Jun",
    idle: 19,
    activity: "Asked about smaller orders on 16 June.",
  },
];
export function segment(account) {
  const { orders, idle, spend } = account;
  if (idle >= 45)
    return {
      name: "Inactive",
      risk: "High",
      next: "Ask what changed since the last purchase and check for unresolved issues.",
    };
  if (orders[5] < orders[4] || spend[5] < spend[4])
    return {
      name: "Slowing",
      risk: "Medium",
      next: "Discuss the recent drop in orders and review upcoming purchasing needs.",
    };
  return {
    name: "Steady",
    risk: "Low",
    next: "Continue the usual check-in schedule and confirm the next order cycle.",
  };
}
