const countEl = document.getElementById("count");
const button = document.getElementById("increment");

async function loadCount() {
  const res = await fetch("/count");
  const data = await res.json();
  countEl.textContent = data.count;
}

async function increment() {
  const res = await fetch("/increment", { method: "POST" });
  const data = await res.json();
  countEl.textContent = data.count;
}

button.addEventListener("click", increment);
loadCount();
