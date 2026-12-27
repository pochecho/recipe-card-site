import { recipes } from "./recipes.js";

function render(list) {
  const root = document.getElementById("recipes");
  if (list.length === 0) {
    root.innerHTML = '<p class="no-results">No recipes match your search.</p>';
    return;
  }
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

const input = document.getElementById("search-input");
const clearBtn = document.getElementById("clear-search");

input.addEventListener("input", () => {
  const query = input.value.trim().toLowerCase();
  clearBtn.hidden = query === "";
  render(
    query === ""
      ? recipes
      : recipes.filter((r) => r.title.toLowerCase().includes(query))
  );
});

clearBtn.addEventListener("click", () => {
  input.value = "";
  clearBtn.hidden = true;
  input.focus();
  render(recipes);
});
