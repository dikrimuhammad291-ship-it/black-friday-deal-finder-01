// Deal or No Deal? — renders the deal list and wires up search, filters and sort.
// No network: all data lives in deals.js beside this file.
import { CHECKED, DEALS } from "./deals.js";

const $ = (id) => document.getElementById(id);
const grid = $("grid"), count = $("count"), empty = $("empty");
const money = (n) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const pct = (d) => Math.round((1 - d.sale / d.usual) * 100);
const VERDICT_LABEL = { "true-low": "TRUE LOW", "good-deal": "GOOD DEAL", routine: "ROUTINE SALE" };

// Best value: the 3 true-low deals that save the most dollars. Computed
// from the data at load, so the badge stays correct if prices change.
const BEST_VALUE = new Set(
  [...DEALS]
    .filter((d) => d.verdict === "true-low")
    .sort((a, b) => (b.usual - b.sale) - (a.usual - a.sale))
    .slice(0, 3)
    .map((d) => d.id),
);

function card(d) {
  const el = document.createElement("article");
  el.className = "card";
  const bestValue = BEST_VALUE.has(d.id)
    ? `<span class="badge best-value">&#9733; BEST VALUE</span>`
    : "";
  el.innerHTML =
    `<span class="badges"><span class="badge ${d.verdict}">${VERDICT_LABEL[d.verdict]}</span>${bestValue}</span>` +
    `<h2></h2>` +
    `<p class="meta"></p>` +
    `<p class="prices"><span class="sale"></span><span class="usual"></span><span class="off"></span></p>` +
    `<p class="save"></p><p class="note"></p>` +
    `<a class="shop" target="_blank" rel="noopener">Shop at ${d.store} &rarr;</a>` +
    `<p class="checked">Price checked ${CHECKED}</p>`;
  el.querySelector("h2").textContent = d.name;
  el.querySelector(".meta").textContent = `${d.store} · ${d.cat}`;
  el.querySelector(".sale").textContent = money(d.sale);
  el.querySelector(".usual").textContent = money(d.usual);
  el.querySelector(".off").textContent = pct(d) + "% off";
  el.querySelector(".save").textContent = "You save " + money(d.usual - d.sale);
  el.querySelector(".note").textContent = d.note;
  el.querySelector(".shop").href = d.url;
  return el;
}

function render() {
  const q = $("q").value.trim().toLowerCase();
  const cat = $("cat").value, store = $("store").value;
  const minOff = Number($("minoff").value), verdict = $("verdict").value;
  const sort = $("sort").value;
  let list = DEALS.filter((d) =>
    (!q || (d.name + " " + d.store + " " + d.cat).toLowerCase().includes(q)) &&
    (!cat || d.cat === cat) && (!store || d.store === store) &&
    pct(d) >= minOff && (!verdict || d.verdict === verdict));
  const by = {
    off: (a, b) => pct(b) - pct(a),
    saved: (a, b) => (b.usual - b.sale) - (a.usual - a.sale),
    "price-asc": (a, b) => a.sale - b.sale,
    "price-desc": (a, b) => b.sale - a.sale,
  }[sort];
  list = [...list].sort(by);
  grid.replaceChildren(...list.map(card));
  const trueLows = list.filter((d) => d.verdict === "true-low").length;
  count.textContent = `${list.length} of ${DEALS.length} deals shown · ${trueLows} true low${trueLows === 1 ? "" : "s"} in this view`;
  empty.hidden = list.length > 0;
}

for (const id of ["q", "cat", "store", "minoff", "verdict", "sort"]) {
  $(id).addEventListener("input", render);
  $(id).addEventListener("change", render);
}

// "True lows only" quick chip: a one-tap shortcut for the verdict filter.
// Kept in sync both ways, so the chip always reflects the dropdown.
const chip = $("chip-truelow");
function syncChip() {
  const on = $("verdict").value === "true-low";
  chip.setAttribute("aria-pressed", String(on));
  chip.classList.toggle("on", on);
}
chip.addEventListener("click", () => {
  $("verdict").value = $("verdict").value === "true-low" ? "" : "true-low";
  syncChip();
  render();
});
$("verdict").addEventListener("change", syncChip);
syncChip();
render();
