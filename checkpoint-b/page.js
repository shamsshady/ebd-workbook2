import { items } from "./items.js";

export function renderItems(list) {
  const ul = document.getElementById("list");
  ul.innerHTML = "";
  for (const item of list) {
    const li = document.createElement("li");
    li.className = "row";
    li.textContent = `${item.name} (${item.category})`;
    ul.append(li);
  }
}

export function matching(list = items) {
  return list.filter((item) => item.category === "bags");
}

export function start() {
  renderItems(items);
  document.getElementById("select").addEventListener("click", () => {
    renderItems(matching(items));
  });
}