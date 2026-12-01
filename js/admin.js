/**
 * Kitchen Admin Studio: search, edit, delete, and reset recipes in localStorage.
 */
(function () {
  const Store = window.KitchenStore;
  const UI = window.KitchenUI;
  const grid = document.getElementById("admin-recipe-grid");
  const searchInput = document.getElementById("admin-search");
  const resetBtn = document.getElementById("reset-catalog");
  const totalEl = document.getElementById("stat-total");
  const customEl = document.getElementById("stat-custom");
  const savedEl = document.getElementById("stat-saved");

  let query = "";

  function render() {
    const all = Store.getRecipes();
    const savedIds = Store.getSavedIds();

    totalEl.textContent = String(all.length);
    customEl.textContent = String(all.filter((r) => r.isCustom).length);
    savedEl.textContent = String(savedIds.length);
    UI.updateSavedBadges();

    const q = query.trim().toLowerCase();
    const filtered = q
      ? all.filter((r) => `${r.title} ${r.category} ${r.cuisine}`.toLowerCase().includes(q))
      : all;

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <span aria-hidden="true">✳</span>
          <h2>No recipes match "${Store.escapeHtml(query)}".</h2>
          <p>Clear your filter or add a brand new recipe to the collection.</p>
          <a class="button button-dark" href="add_recipe.html">Add a recipe →</a>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered
      .map((recipe) => {
        const detailHref = `recipe_details.html?id=${encodeURIComponent(recipe.id)}`;
        const editHref = `add_recipe.html?edit=${encodeURIComponent(recipe.id)}`;
        return `
          <article class="admin-card">
            <a class="admin-card-photo" href="${detailHref}">
              <img src="${Store.escapeHtml(recipe.image)}" alt="${Store.escapeHtml(recipe.title)}" loading="lazy">
              <span class="recipe-badge">${Store.escapeHtml(recipe.category)}</span>
            </a>
            <div class="admin-card-body">
              <span class="eyebrow">${Store.escapeHtml(recipe.prepMinutes)} MIN · ${Store.escapeHtml(recipe.servings)} SERVINGS</span>
              <h2><a href="${detailHref}">${Store.escapeHtml(recipe.title)}</a></h2>
              <p>${Store.escapeHtml(recipe.summary)}</p>
              <div class="admin-card-actions">
                <a class="button button-outline" href="${editHref}">Edit</a>
                <button class="button button-danger" type="button" data-delete-id="${Store.escapeHtml(recipe.id)}" data-delete-title="${Store.escapeHtml(recipe.title)}">Delete</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-delete-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const title = btn.dataset.deleteTitle;
        if (window.confirm(`Remove "${title}" from the catalog?`)) {
          Store.deleteRecipe(btn.dataset.deleteId);
          UI.showToast(`Removed "${title}"`);
          render();
        }
      });
    });
  }

  searchInput?.addEventListener("input", (event) => {
    query = event.target.value;
    render();
  });

  resetBtn?.addEventListener("click", () => {
    if (window.confirm("Restore the default 6 recipes? Any custom additions or edits will be reset.")) {
      Store.resetRecipes();
      UI.showToast("Catalog restored to defaults");
      render();
    }
  });

  render();
})();
