/**
 * Client-side persistence layer (localStorage) for recipes, saved favourites, and demo user session.
 */
(function () {
  const KEYS = {
    RECIPES: "kitchenChronicles.recipes.v2",
    SAVED: "kitchenChronicles.savedIds.v2",
    LEGACY_SAVED: "kitchenChronicles.savedRecipes",
    USER: "kitchenChronicles.user.v2"
  };

  function safeParse(raw, fallback) {
    try {
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function cloneSeed() {
    return JSON.parse(JSON.stringify(window.KITCHEN_SEED_RECIPES || []));
  }

  function getRecipes() {
    const stored = safeParse(localStorage.getItem(KEYS.RECIPES), null);
    if (Array.isArray(stored) && stored.length > 0) {
      return stored;
    }
    const seed = cloneSeed();
    localStorage.setItem(KEYS.RECIPES, JSON.stringify(seed));
    return seed;
  }

  function getRecipeById(id) {
    const recipes = getRecipes();
    return recipes.find((item) => item.id === id) || null;
  }

  function slugify(text) {
    return String(text || "recipe")
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "recipe";
  }

  function saveRecipe(recipeInput) {
    const recipes = getRecipes();
    const cleanId = recipeInput.id ? String(recipeInput.id) : slugify(recipeInput.title);
    const existingIndex = recipes.findIndex((r) => r.id === cleanId);

    const record = {
      id: existingIndex >= 0 ? cleanId : ensureUniqueId(cleanId, recipes),
      title: recipeInput.title.trim(),
      titleAccent: recipeInput.titleAccent || recipeInput.title.trim().split(" ").slice(-1)[0],
      category: recipeInput.category || "Comfort food",
      badge: recipeInput.badge || "Home Kitchen",
      cuisine: recipeInput.cuisine || "Homemade",
      prepMinutes: Number(recipeInput.prepMinutes) || 30,
      servings: Number(recipeInput.servings) || 4,
      difficulty: recipeInput.difficulty || "Easy",
      image: recipeInput.image || "images/photo1.jpeg",
      summary: recipeInput.summary.trim(),
      tip: (recipeInput.tip || "Taste and season as you go.").trim(),
      closingNote: (recipeInput.closingNote || "Made from scratch and meant to be shared.").trim(),
      featured: Boolean(recipeInput.featured),
      isCustom: recipeInput.isCustom !== undefined ? Boolean(recipeInput.isCustom) : existingIndex < 0,
      ingredients: Array.isArray(recipeInput.ingredients) ? recipeInput.ingredients : [],
      steps: Array.isArray(recipeInput.steps) ? recipeInput.steps : []
    };

    if (existingIndex >= 0) {
      recipes[existingIndex] = { ...recipes[existingIndex], ...record };
    } else {
      recipes.unshift(record);
    }

    localStorage.setItem(KEYS.RECIPES, JSON.stringify(recipes));
    return record;
  }

  function ensureUniqueId(base, recipes) {
    if (!recipes.some((r) => r.id === base)) return base;
    let counter = 2;
    while (recipes.some((r) => r.id === `${base}-${counter}`)) {
      counter += 1;
    }
    return `${base}-${counter}`;
  }

  function deleteRecipe(id) {
    const recipes = getRecipes().filter((r) => r.id !== id);
    localStorage.setItem(KEYS.RECIPES, JSON.stringify(recipes));

    const savedIds = getSavedIds().filter((savedId) => savedId !== id);
    localStorage.setItem(KEYS.SAVED, JSON.stringify(savedIds));
    return recipes;
  }

  function resetRecipes() {
    const seed = cloneSeed();
    localStorage.setItem(KEYS.RECIPES, JSON.stringify(seed));
    return seed;
  }

  function migrateLegacySaved() {
    const legacy = safeParse(localStorage.getItem(KEYS.LEGACY_SAVED), []);
    if (Array.isArray(legacy) && legacy.length > 0) {
      const migrated = legacy.map((item) => item.id).filter(Boolean);
      localStorage.setItem(KEYS.SAVED, JSON.stringify(Array.from(new Set(migrated))));
      localStorage.removeItem(KEYS.LEGACY_SAVED);
      return migrated;
    }
    return [];
  }

  function getSavedIds() {
    const raw = localStorage.getItem(KEYS.SAVED);
    if (raw === null) {
      return migrateLegacySaved();
    }
    const parsed = safeParse(raw, []);
    return Array.isArray(parsed) ? parsed : [];
  }

  function isSaved(id) {
    return getSavedIds().includes(id);
  }

  function toggleSaved(id) {
    const current = getSavedIds();
    const exists = current.includes(id);
    const next = exists ? current.filter((item) => item !== id) : [...current, id];
    localStorage.setItem(KEYS.SAVED, JSON.stringify(next));
    return { saved: !exists, count: next.length };
  }

  function clearSaved() {
    localStorage.setItem(KEYS.SAVED, JSON.stringify([]));
  }

  function getUser() {
    return safeParse(localStorage.getItem(KEYS.USER), null);
  }

  function setUser(user) {
    localStorage.setItem(KEYS.USER, JSON.stringify(user));
  }

  function clearUser() {
    localStorage.removeItem(KEYS.USER);
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatQuantity(baseAmount, scaleFactor) {
    if (baseAmount === null || baseAmount === undefined || Number.isNaN(Number(baseAmount))) {
      return "";
    }
    const scaled = Number(baseAmount) * scaleFactor;
    if (scaled >= 10) {
      return String(Math.round(scaled));
    }
    const whole = Math.floor(scaled);
    const frac = scaled - whole;
    const fractions = [
      [0, ""],
      [0.25, "¼"],
      [1 / 3, "⅓"],
      [0.5, "½"],
      [2 / 3, "⅔"],
      [0.75, "¾"],
      [1, ""]
    ];
    let closest = fractions[0];
    for (const candidate of fractions) {
      if (Math.abs(frac - candidate[0]) < Math.abs(frac - closest[0])) {
        closest = candidate;
      }
    }
    if (closest[0] === 1) {
      return String(whole + 1);
    }
    if (!closest[1]) {
      return whole === 0 ? String(Math.round(scaled * 10) / 10) : String(whole);
    }
    return whole > 0 ? `${whole}${closest[1]}` : closest[1];
  }

  window.KitchenStore = {
    getRecipes,
    getRecipeById,
    saveRecipe,
    deleteRecipe,
    resetRecipes,
    getSavedIds,
    isSaved,
    toggleSaved,
    clearSaved,
    getUser,
    setUser,
    clearUser,
    escapeHtml,
    formatQuantity
  };
})();
