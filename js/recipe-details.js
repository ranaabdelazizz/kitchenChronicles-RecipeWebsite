/**
 * Dynamic recipe details view: loads recipe by ?id=, scales servings, checks ingredients/steps, and saves to favourites.
 */
(function () {
  const Store = window.KitchenStore;
  const UI = window.KitchenUI;
  const root = document.getElementById("recipe-detail-root");

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id");
  const allRecipes = Store.getRecipes();
  const recipe = requestedId ? Store.getRecipeById(requestedId) : allRecipes[0];

  if (!recipe) {
    document.title = "Recipe Not Found | Kitchen Chronicles";
    root.innerHTML = `
      <div class="breadcrumb"><a href="index.html">Home</a><span>/</span><a href="user_page.html">Recipes</a><span>/</span><span>Not found</span></div>
      <section class="empty-state" style="margin-bottom: 64px;">
        <span aria-hidden="true">✳</span>
        <h2>We couldn't find that recipe.</h2>
        <p>It may have been removed or renamed in your local collection. Browse all recipes to pick something delicious.</p>
        <a class="button button-dark" href="user_page.html">Back to Discover →</a>
      </section>
    `;
    return;
  }

  let currentServings = recipe.servings || 4;
  const checkedIngredients = new Set();
  const doneSteps = new Set();

  document.title = `${recipe.title} | Kitchen Chronicles`;

  function formatTitleParts(title, accent) {
    if (!accent || !title.toLowerCase().includes(accent.toLowerCase())) {
      return Store.escapeHtml(title);
    }
    const idx = title.toLowerCase().lastIndexOf(accent.toLowerCase());
    const prefix = title.slice(0, idx);
    const highlighted = title.slice(idx, idx + accent.length);
    const suffix = title.slice(idx + accent.length);
    return `${Store.escapeHtml(prefix)}<em>${Store.escapeHtml(highlighted)}</em>${Store.escapeHtml(suffix)}`;
  }

  function renderIngredientsList() {
    const scale = currentServings / (recipe.servings || 4);
    const list = document.getElementById("ingredient-list");
    const servingsValue = document.getElementById("servings-value");
    if (servingsValue) servingsValue.textContent = `${currentServings} serving${currentServings === 1 ? "" : "s"}`;
    if (!list) return;

    list.innerHTML = (recipe.ingredients || [])
      .map((ing, index) => {
        const qty = Store.formatQuantity(ing.amount, scale);
        const amountLabel = qty ? `${qty}${ing.unit ? " " + ing.unit : ""}` : ing.unit || "";
        const isChecked = checkedIngredients.has(index);
        return `
          <li>
            <button class="ingredient-item ${isChecked ? "is-checked" : ""}" type="button" data-ing-index="${index}" aria-pressed="${isChecked}">
              <span class="ingredient-left">
                <span class="ingredient-check" aria-hidden="true">✓</span>
                <span class="ingredient-name">${Store.escapeHtml(ing.item)}</span>
              </span>
              <b class="ingredient-amount">${Store.escapeHtml(amountLabel)}</b>
            </button>
          </li>
        `;
      })
      .join("");

    list.querySelectorAll("[data-ing-index]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.ingIndex);
        if (checkedIngredients.has(idx)) {
          checkedIngredients.delete(idx);
        } else {
          checkedIngredients.add(idx);
        }
        renderIngredientsList();
      });
    });
  }

  function renderStepsList() {
    const stepsEl = document.getElementById("steps-list");
    if (!stepsEl) return;

    stepsEl.innerHTML = (recipe.steps || [])
      .map((step, index) => {
        const isDone = doneSteps.has(index);
        const number = String(index + 1).padStart(2, "0");
        return `
          <li class="${isDone ? "is-done" : ""}" data-step-index="${index}" tabindex="0" role="button" aria-pressed="${isDone}">
            <span class="step-number">${isDone ? "✓" : number}</span>
            <div>
              <h3>${Store.escapeHtml(step.title)}</h3>
              <p>${Store.escapeHtml(step.text)}</p>
            </div>
          </li>
        `;
      })
      .join("");

    stepsEl.querySelectorAll("[data-step-index]").forEach((item) => {
      const toggle = () => {
        const idx = Number(item.dataset.stepIndex);
        if (doneSteps.has(idx)) {
          doneSteps.delete(idx);
        } else {
          doneSteps.add(idx);
        }
        renderStepsList();
      };
      item.addEventListener("click", toggle);
      item.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggle();
        }
      });
    });
  }

  function syncSaveState() {
    const btn = document.getElementById("save-recipe");
    if (!btn) return;
    const saved = Store.isSaved(recipe.id);
    btn.classList.toggle("is-saved", saved);
    btn.setAttribute("aria-pressed", String(saved));
    btn.innerHTML = `<span aria-hidden="true">${saved ? "♥" : "♡"}</span> ${saved ? "Saved to your recipes" : "Save this recipe"}`;
  }

  const related = allRecipes.filter((r) => r.id !== recipe.id).slice(0, 3);

  root.innerHTML = `
    <div class="breadcrumb">
      <a href="index.html">Home</a><span>/</span>
      <a href="user_page.html">Recipes</a><span>/</span>
      <span>${Store.escapeHtml(recipe.title)}</span>
    </div>

    <section class="recipe-hero">
      <div class="recipe-hero-photo">
        <img src="${Store.escapeHtml(recipe.image)}" alt="${Store.escapeHtml(recipe.title)}">
      </div>
      <div class="recipe-intro">
        <span class="eyebrow"><span class="eyebrow-dot"></span> ${Store.escapeHtml(recipe.category)} · ${Store.escapeHtml(recipe.cuisine)}</span>
        <h1>${formatTitleParts(recipe.title, recipe.titleAccent)}</h1>
        <p>${Store.escapeHtml(recipe.summary)}</p>
        <div class="recipe-facts">
          <div><b>${Store.escapeHtml(recipe.prepMinutes)}</b><span>MINUTES</span></div>
          <i></i>
          <div><b>${Store.escapeHtml(recipe.servings)}</b><span>SERVINGS</span></div>
          <i></i>
          <div><b>${Store.escapeHtml(recipe.difficulty)}</b><span>EFFORT</span></div>
        </div>
        <div class="recipe-actions-row">
          <button id="save-recipe" class="save-button" type="button" aria-pressed="false"></button>
          <button id="print-recipe" class="button button-ghost" type="button">Print recipe</button>
          <a class="button button-ghost" href="add_recipe.html?edit=${encodeURIComponent(recipe.id)}">Edit</a>
        </div>
        <p id="save-message" class="save-message" aria-live="polite"></p>
      </div>
    </section>

    <div class="recipe-content">
      <section class="ingredients panel">
        <div class="section-heading">
          <span class="eyebrow">GET EVERYTHING READY</span>
          <h2>Ingredients</h2>
        </div>
        <div class="servings-bar">
          <p class="servings-note">Scaled for <strong id="servings-value"></strong></p>
          <div class="servings-stepper" aria-label="Adjust servings">
            <button id="servings-down" class="stepper-btn" type="button" aria-label="Decrease servings">−</button>
            <button id="servings-up" class="stepper-btn" type="button" aria-label="Increase servings">+</button>
          </div>
        </div>
        <ul id="ingredient-list" class="ingredient-list"></ul>
        <div class="ingredient-tip">
          <span aria-hidden="true">✳</span>
          <p><b>A little tip</b><br>${Store.escapeHtml(recipe.tip)}</p>
        </div>
      </section>

      <section class="method">
        <div class="section-heading">
          <span class="eyebrow">LET'S MAKE IT · CLICK STEPS AS YOU COOK</span>
          <h2>Method</h2>
        </div>
        <ol id="steps-list" class="steps"></ol>
      </section>
    </div>

    <aside class="closing-note">
      <span aria-hidden="true">✿</span>
      <p>${Store.escapeHtml(recipe.closingNote)}</p>
    </aside>

    ${
      related.length
        ? `
      <section class="related-section">
        <span class="eyebrow">KEEP COOKING</span>
        <h2>More from the collection</h2>
        <div class="feature-grid" style="padding: 0;">
          ${related
            .map(
              (item) => `
            <a class="feature-card" href="recipe_details.html?id=${encodeURIComponent(item.id)}">
              <div class="card-image">
                <img src="${Store.escapeHtml(item.image)}" alt="${Store.escapeHtml(item.title)}" loading="lazy">
                <span class="card-tag">${Store.escapeHtml(item.category)}</span>
                <span class="card-arrow" aria-hidden="true">↗</span>
              </div>
              <div class="card-copy">
                <div>
                  <h3>${Store.escapeHtml(item.title)}</h3>
                  <p>${Store.escapeHtml(item.summary)}</p>
                </div>
                <span class="card-time">${Store.escapeHtml(item.prepMinutes)} min</span>
              </div>
            </a>
          `
            )
            .join("")}
        </div>
      </section>
    `
        : ""
    }
  `;

  syncSaveState();
  renderIngredientsList();
  renderStepsList();

  document.getElementById("save-recipe")?.addEventListener("click", () => {
    const result = Store.toggleSaved(recipe.id);
    syncSaveState();
    UI.updateSavedBadges();
    const msg = document.getElementById("save-message");
    if (msg) {
      msg.textContent = result.saved ? "Saved to your recipe box on this device." : "Removed from your saved recipes.";
    }
    UI.showToast(result.saved ? "Saved to your recipe box" : "Removed from saved recipes");
  });

  document.getElementById("print-recipe")?.addEventListener("click", () => {
    window.print();
  });

  document.getElementById("servings-down")?.addEventListener("click", () => {
    if (currentServings > 1) {
      currentServings -= 1;
      renderIngredientsList();
    }
  });

  document.getElementById("servings-up")?.addEventListener("click", () => {
    if (currentServings < 24) {
      currentServings += 1;
      renderIngredientsList();
    }
  });
})();
