/**
 * Add or edit a recipe and persist it in KitchenStore.
 */
(function () {
  const Store = window.KitchenStore;
  const form = document.getElementById("recipe-form");
  const errorEl = document.getElementById("recipe-form-error");
  const presetSelect = document.getElementById("recipe_image_preset");
  const heading = document.getElementById("form-heading");
  const submitBtn = document.getElementById("submit-recipe-btn");

  const presets = window.KITCHEN_IMAGE_PRESETS || [];
  presetSelect.innerHTML = presets
    .map((p) => `<option value="${Store.escapeHtml(p.path)}">${Store.escapeHtml(p.label)}</option>`)
    .join("");

  const params = new URLSearchParams(window.location.search);
  const editId = params.get("edit");
  const editingRecipe = editId ? Store.getRecipeById(editId) : null;

  function formatIngredientLine(ing) {
    if (ing.amount !== null && ing.amount !== undefined) {
      return `${ing.amount}${ing.unit ? " " + ing.unit : ""} ${ing.item}`.trim();
    }
    return ing.unit ? `${ing.item}, ${ing.unit}` : ing.item;
  }

  function parseIngredientLine(line) {
    const trimmed = line.trim();
    const match = trimmed.match(/^(\d+(?:\.\d+)?)\s*(g|kg|ml|l|tbsp|tsp|cup|cups|cloves|large|slices|handful)?\s+(.+)$/i);
    if (match) {
      return {
        amount: Number(match[1]),
        unit: match[2] || "",
        item: match[3].trim()
      };
    }
    return {
      amount: null,
      unit: "As needed",
      item: trimmed
    };
  }

  function parseSteps(text) {
    return text
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line, index) => {
        const colonIdx = line.indexOf(":");
        if (colonIdx > 2 && colonIdx < 36) {
          return {
            title: line.slice(0, colonIdx).trim(),
            text: line.slice(colonIdx + 1).trim()
          };
        }
        return {
          title: `Step ${index + 1}`,
          text: line
        };
      });
  }

  if (editingRecipe) {
    document.title = `Edit ${editingRecipe.title} | Kitchen Chronicles`;
    heading.innerHTML = `Edit <em>${Store.escapeHtml(editingRecipe.title)}.</em>`;
    submitBtn.textContent = "Save changes →";

    document.getElementById("recipe_name").value = editingRecipe.title;
    document.getElementById("recipe_category").value = editingRecipe.category;
    document.getElementById("recipe_cuisine").value = editingRecipe.cuisine || "Homemade";
    document.getElementById("recipe_time").value = editingRecipe.prepMinutes;
    document.getElementById("recipe_servings").value = editingRecipe.servings;
    document.getElementById("recipe_difficulty").value = editingRecipe.difficulty;
    presetSelect.value = editingRecipe.image;
    document.getElementById("recipe_summary").value = editingRecipe.summary;
    document.getElementById("recipe_ingredients").value = (editingRecipe.ingredients || [])
      .map(formatIngredientLine)
      .join("\n");
    document.getElementById("recipe_steps").value = (editingRecipe.steps || [])
      .map((s) => (s.title && !s.title.startsWith("Step ") ? `${s.title}: ${s.text}` : s.text))
      .join("\n");
    document.getElementById("recipe_tip").value = editingRecipe.tip || "";
  }

  function showError(msg) {
    errorEl.textContent = msg;
    errorEl.hidden = false;
    errorEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    errorEl.hidden = true;

    const title = document.getElementById("recipe_name").value.trim();
    const category = document.getElementById("recipe_category").value;
    const cuisine = document.getElementById("recipe_cuisine").value.trim() || "Homemade";
    const prepMinutes = Number(document.getElementById("recipe_time").value);
    const servings = Number(document.getElementById("recipe_servings").value);
    const difficulty = document.getElementById("recipe_difficulty").value;
    const image = presetSelect.value || "images/photo1.jpeg";
    const summary = document.getElementById("recipe_summary").value.trim();
    const ingredientsRaw = document.getElementById("recipe_ingredients").value;
    const stepsRaw = document.getElementById("recipe_steps").value;
    const tip = document.getElementById("recipe_tip").value.trim();

    if (title.length < 3) {
      showError("Please enter a recipe title (at least 3 characters).");
      return;
    }
    if (!summary) {
      showError("Please add a short description for your recipe.");
      return;
    }

    const ingredients = ingredientsRaw
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean)
      .map(parseIngredientLine);

    if (!ingredients.length) {
      showError("Please list at least one ingredient.");
      return;
    }

    const steps = parseSteps(stepsRaw);
    if (!steps.length) {
      showError("Please include at least one preparation step.");
      return;
    }

    const saved = Store.saveRecipe({
      id: editingRecipe ? editingRecipe.id : undefined,
      title,
      category,
      cuisine,
      badge: editingRecipe ? editingRecipe.badge : "Community Recipe",
      prepMinutes,
      servings,
      difficulty,
      image,
      summary,
      tip: tip || undefined,
      ingredients,
      steps
    });

    window.location.href = `recipe_details.html?id=${encodeURIComponent(saved.id)}`;
  });
})();
