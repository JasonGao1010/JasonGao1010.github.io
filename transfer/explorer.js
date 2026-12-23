const el = id => document.getElementById(id);
const set = (id, value) => { el(id).textContent = value; };
const percent = n => (100 * n).toFixed(1) + "%";
const count = n => Number(n.toFixed(1)).toLocaleString("en-US");
const choices = key => Array.from(new Set(trials.map(r => r[key])));
const buttons = new Map();

for (const key of ["pair", "shift"]) {
  for (const name of choices(key)) el(key).add(new Option(name, name));
}
for (const id of ["pair", "shift", "budget"]) el(id).addEventListener("change", render);
for (const name of choices("shift")) {
  const btn = document.createElement("button");
  btn.append(name, document.createElement("strong"));
  const track = document.createElement("span");
  track.append(document.createElement("i"));
  btn.append(track);
  btn.addEventListener("click", () => {
    el("shift").value = name;
    render();
  });
  el("all").append(btn);
  buttons.set(name, btn);
}

function render() {
  const pair = el("pair").value;
  const [source, target] = pair.split(" → ");
  const k = Number(el("budget").value);
  const group = trials.filter(r => r.k === k && r.pair === pair);
  const trial = group.find(r => r.shift === el("shift").value);
  const {used, best, total, overlap} = trial;
  set("reading", target + " lost " + count(total) + " detections. The " + k + " scenes chosen by " + source + " captured " + count(used) + " of them, averaged over ties.");
  set("source", "Selected by " + source);
  set("target", "Best " + k + " for " + target);
  set("coverage", percent(used / total));
  set("optimal", percent(best / total));
  el("usedBar").style.width = percent(used / total);
  el("bestBar").style.width = percent(best / total);
  set("efficiency", percent(used / best));
  set("effExplanation", "The reused scenes captured " + count(used) + " losses out of the " + count(best) + " possible with the best " + k + " scenes.");
  set("overlap", percent(overlap));
  set("overlapExplanation", "The detectors shared " + count(k * overlap) + " of their " + k + " hardest scenes on average.");
  for (const t of group) {
    const btn = buttons.get(t.shift);
    const score = percent(t.used / t.best);
    btn.querySelector("strong").textContent = score;
    btn.querySelector("i").style.width = score;
    btn.setAttribute("aria-pressed", String(trial === t));
    btn.setAttribute("aria-label", t.shift + ", efficiency " + score);
  }
}
render();
