/**
 * Saved recipes box: renders actual saved recipe cards with photos, links, and removal controls.
 */
(function () {
  const Store = window.KitchenStore;
  const UI = window.KitchenUI;
  const container = document.getElementById("saved-recipes");
  const toolbar = document.getElementById("saved-toolbar");
  const summary = document.getElementById("saved-summary");
  const clearBtn = document.getElementById("clear-saved");

  function renderSavedRecipes() {
    const savedIds = Store.getSavedIds();
    const recipes = savedIds
      .map((id) => Store.getRecipeById(id))
      .filter(Boolean);

    UI.updateSavedBadges();

    if (!recipes.length) {
      toolbar.hidden = true;
      container.classList.add("is-empty");
      container.innerHTML = `
        <div class="empty-state">
          <span aria-hidden="true">♡</span>
          <h2>Your recipe box is ready.</h2>
          <p>Tap the heart on any recipe in Discover or on a recipe page, and it will stay saved right here on your device.</p>
          <a class="button button-dark" href="user_page.html">Find a recipe <span aria-hidden="true">→</span></a>
        </div>
      `;
      return;
    }

    toolbar.hidden = false;
    summary.textContent = `${recipes.length} saved recipe${recipes.length === 1 ? "" : "s"}`;
    container.classList.remove("is-empty");

    container.innerHTML = recipes
      .map((recipe) => {
        const href = `recipe_details.html?id=${encodeURIComponent(recipe.id)}`;
        return `
          <article class="saved-card">
            <a class="saved-photo" href="${href}" aria-label="View ${Store.escapeHtml(recipe.title)}">
              <img src="${Store.escapeHtml(recipe.image)}" alt="${Store.escapeHtml(recipe.title)}" loading="lazy">
            </a>
            <div class="saved-card-copy">
              <span class="eyebrow">${Store.escapeHtml(recipe.category)} · ${Store.escapeHtml(recipe.prepMinutes)} MIN</span>
              <h2><a href="${href}">${Store.escapeHtml(recipe.title)}</a></h2>
              <p>${Store.escapeHtml(recipe.summary)}</p>
              <div class="saved-card-actions">
                <a href="${href}">View recipe →</a>
                <button class="remove-button" type="button" data-remove="${Store.escapeHtml(recipe.id)}">Remove</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    container.querySelectorAll("[data-remove]").forEach((button) => {
      button.addEventListener("click", () => {
        Store.toggleSaved(button.dataset.remove);
        UI.showToast("Removed from saved recipes");
        renderSavedRecipes();
      });
    });
  }

  clearBtn?.addEventListener("click", () => {
    Store.clearSaved();
    UI.showToast("Cleared saved recipes");
    renderSavedRecipes();
  });

  renderSavedRecipes();
})();
