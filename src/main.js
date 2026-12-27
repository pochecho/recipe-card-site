import { recipes } from "./recipes.js";

function render(list) {
  const root = document.getElementById("recipes");
  root.innerHTML = list
    .map(
      (r) => `
      <article class="card">
        <h2>${r.title}</h2>
        <p>${r.minutes} minutes</p>
        <p>${r.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</p>
        <p>${r.note}</p>
      </article>`
    )
    .join("");
}

render(recipes);
