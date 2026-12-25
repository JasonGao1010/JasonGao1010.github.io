const el = id => document.getElementById(id);
const set = (id, value) => { el(id).textContent = value; };
const percent = n => (100 * n).toFixed(1) + "%";
const count = n => Number(n.toFixed(1)).toLocaleString("en-US");
const choices = key => [...new Set(trials.map(row => row[key]))];
const shifts = new Map();
const captions = {
  "0332": "Watch the box around the pedestrian on the right as the camera yaw changes.",
  "0915": "A box at the far right of the intersection disappears after the roll shift.",
  "0039": "Watch the boxes along the right curb shift around the parked cars."
};

function row(label, values, selected = false) {
  const tr = document.createElement("tr");
  const th = document.createElement("th");
  th.scope = "row";
  th.textContent = label;
  tr.append(th);
  for (const value of values) tr.insertCell().textContent = value;
  if (selected) tr.className = "selected";
  return tr;
}

function reveal(value) {
  const amount = Number(value);
  el("handle").value = amount;
  el("viewer").style.setProperty("--reveal", amount + "%");
  el("viewer").toggleAttribute("data-full", amount === 0 || amount === 100);
  el("handle").setAttribute("aria-valuetext", amount + "% original, " + (100 - amount) + "% shifted");
}

el("handle").addEventListener("input", event => reveal(event.target.value));
el("showClean").addEventListener("click", () => reveal(100));
el("showShift").addEventListener("click", () => reveal(0));

function showScene(example) {
  const {scene, detector, shift, counts} = example;
  for (const button of el("scenes").children) {
    button.setAttribute("aria-pressed", String(button.value === scene));
  }
  for (const id of ["clean", "changed"]) el(id).src = scene + ".png";
  set("caseTitle", detector + " · " + shift);
  set("shiftLabel", shift);
  set("caption", captions[scene]);
  el("handle").setAttribute("aria-label", "Compare " + detector + " boxes in scene " + scene);
  reveal(62);
  el("sceneRows").replaceChildren(...counts.map(({model, lost, clean}) =>
    row(model, [count(lost) + " / " + count(clean), percent(lost / clean)])));
  // The full-scene replay starts from the detector and perturbation shown in this frame.
  el("pair").value = choices("pair").find(pair => pair.startsWith(detector + " → "));
  el("shift").value = shift;
  renderReplay();
}

for (const example of examples) {
  const button = document.createElement("button");
  button.type = "button";
  button.value = example.scene;
  button.textContent = "Scene " + example.scene;
  button.addEventListener("click", () => showScene(example));
  el("scenes").append(button);
}

for (const key of ["pair", "shift"]) {
  for (const name of choices(key)) el(key).add(new Option(name, name));
}
for (const id of ["pair", "shift", "budget"]) el(id).addEventListener("change", renderReplay);
for (const name of choices("shift")) {
  const button = document.createElement("button");
  button.type = "button";
  button.append(name, document.createElement("strong"));
  button.addEventListener("click", () => {
    el("shift").value = name;
    renderReplay();
  });
  el("all").append(button);
  shifts.set(name, button);
}

function renderReplay() {
  const pair = el("pair").value;
  const [source, target] = pair.split(" → ");
  const k = Number(el("budget").value);
  const group = trials.filter(r => r.k === k && r.pair === pair);
  const trial = group.find(r => r.shift === el("shift").value);
  const alternate = trials.find(r => r.k === k && r.shift === trial.shift &&
    r.pair !== pair && r.pair.endsWith(" → " + target));
  const {used, best, total} = trial;
  set("reading", source + "’s " + k + " scenes capture " + count(used) + " of " +
    target + "’s " + count(total) + " lost detections.");
  const result = r => row(r.pair.split(" → ")[0], [
    count(k * r.overlap) + " / " + k, count(r.used), percent(r.used / r.total), percent(r.used / r.best)
  ], r === trial);
  el("resultRows").replaceChildren(
    result(trial), result(alternate),
    row(target + " (optimal)", [k + " / " + k, count(best), percent(best / total), percent(1)])
  );
  for (const t of group) {
    const button = shifts.get(t.shift);
    const score = percent(t.used / t.best);
    button.querySelector("strong").textContent = score;
    button.setAttribute("aria-pressed", String(trial === t));
    button.setAttribute("aria-label", t.shift + ", efficiency " + score);
  }
}

showScene(examples[0]);
