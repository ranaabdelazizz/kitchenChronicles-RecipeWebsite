/**
 * Discover page: search, category filtering, sorting, and live recipe saving.
 */
(function () {
  const Store = window.KitchenStore;
  const UI = window.KitchenUI;
  const grid = document.getElementById("recipes");
  const categoryList = document.getElementById("category-list");
  const searchInput = document.getElementById("recipe-search");
  const sortSelect = document.getElementById("recipe-sort");
  const summaryEl = document.getElementById("results-summary");

  let activeCategory = "All";
  let searchQuery = "";
  let sortMode = "featured";

  function getCategories(recipes) {
    const counts = new Map();
    recipes.forEach((r) => {
      counts.set(r.category, (counts.get(r.category) || 0) + 1);
    });
    return [
      { key: "All", label: "All recipes", count: recipes.length },
      ...Array.from(counts.entries()).map(([key, count]) => ({ key, label: key, count }))
    ];
  }

  function renderCategories(recipes) {
    const categories = getCategories(recipes);
    if (!categories.some((c) => c.key === activeCategory)) {
      activeCategory = "All";
    }
    categoryList.innerHTML = categories
      .map(
        (cat) => `
          <button
            class="category ${cat.key === activeCategory ? "active" : ""}"
            type="button"
            role="tab"
            aria-selected="${cat.key === activeCategory}"
            data-category="${Store.escapeHtml(cat.key)}"
          >
            ${Store.escapeHtml(cat.label)} <span>${String(cat.count).padStart(2, "0")}</span>
          </button>
        `
      )
      .join("");

    categoryList.querySelectorAll("[data-category]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.category;
        render();
      });
    });
  }

  function filterAndSort(recipes) {
    const q = searchQuery.trim().toLowerCase();
    const filtered = recipes.filter((recipe) => {
      const matchesCat = activeCategory === "All" || recipe.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;

      const haystack = [
        recipe.title,
        recipe.category,
        recipe.cuisine,
        recipe.summary,
        ...(recipe.ingredients || []).map((i) => i.item)
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    const sorted = [...filtered];
    if (sortMode === "quickest") {
      sorted.sort((a, b) => (a.prepMinutes || 0) - (b.prepMinutes || 0));
    } else if (sortMode === "az") {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    } else {
      sorted.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    }
    return sorted;
  }

  function render() {
    const allRecipes = Store.getRecipes();
    renderCategories(allRecipes);
    const recipes = filterAndSort(allRecipes);
    const savedIds = Store.getSavedIds();

    summaryEl.textContent =
      recipes.length === allRecipes.length
        ? `${recipes.length} recipes in your kitchen`
        : `Showing ${recipes.length} of ${allRecipes.length} recipes`;

    if (recipes.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <span aria-hidden="true">✳</span>
          <h2>No matching recipes found.</h2>
          <p>Try searching a different ingredient or reset your filters to browse the full collection.</p>
          <button id="clear-filters" class="button button-dark" type="button">Reset filters</button>
        </div>
      `;
      document.getElementById("clear-filters")?.addEventListener("click", () => {
        activeCategory = "All";
        searchQuery = "";
        searchInput.value = "";
        sortMode = "featured";
        sortSelect.value = "featured";
        render();
      });
      return;
    }

    const cardsHtml = recipes
      .map((recipe) => {
        const saved = savedIds.includes(recipe.id);
        const detailHref = `recipe_details.html?id=${encodeURIComponent(recipe.id)}`;
        return `
          <article class="recipe-card">
            <div class="recipe-photo-wrap">
              <a class="recipe-photo" href="${detailHref}" aria-label="View ${Store.escapeHtml(recipe.title)} recipe">
                <img src="${Store.escapeHtml(recipe.image)}" alt="${Store.escapeHtml(recipe.title)}" loading="lazy">
              </a>
              <span class="recipe-badge">${Store.escapeHtml(recipe.badge || recipe.category)}</span>
              <button
                class="save-dot ${saved ? "is-saved" : ""}"
                type="button"
                data-save-id="${Store.escapeHtml(recipe.id)}"
                aria-pressed="${saved}"
                aria-label="${saved ? "Remove from saved recipes" : "Save recipe"}"
                title="${saved ? "Saved" : "Save recipe"}"
              >${saved ? "♥" : "♡"}</button>
            </div>
            <div class="recipe-meta">
              <span>${Store.escapeHtml(recipe.category)}</span>
              <span>${Store.escapeHtml(recipe.prepMinutes)} MIN · ${Store.escapeHtml(recipe.difficulty)}</span>
            </div>
            <h2><a href="${detailHref}">${Store.escapeHtml(recipe.title)}</a></h2>
            <p>${Store.escapeHtml(recipe.summary)}</p>
            <a class="recipe-link" href="${detailHref}">Get the recipe <span aria-hidden="true">→</span></a>
          </article>
        `;
      })
      .join("");

    const promptCard = `
      <article class="recipe-card recipe-prompt">
        <span class="prompt-spark" aria-hidden="true">✳</span>
        <span class="eyebrow">YOUR TURN</span>
        <h2>Have a recipe<br>to share?</h2>
        <p>Add your own family favorite to the collection—it saves right in your browser.</p>
        <a class="button button-dark" href="add_recipe.html">Add a recipe <span aria-hidden="true">→</span></a>
      </article>
    `;

    grid.innerHTML = cardsHtml + promptCard;

    grid.querySelectorAll("[data-save-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const result = Store.toggleSaved(btn.dataset.saveId);
        UI.updateSavedBadges();
        UI.showToast(result.saved ? "Saved to your recipe box" : "Removed from saved recipes");
        render();
      });
    });
  }

  searchInput?.addEventListener("input", (event) => {
    searchQuery = event.target.value;
    render();
  });

  sortSelect?.addEventListener("change", (event) => {
    sortMode = event.target.value;
    render();
  });

  render();
})();
