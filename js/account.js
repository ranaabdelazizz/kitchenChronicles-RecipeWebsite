/**
 * Client-side demo account sign-up / sign-in and role selection.
 */
(function () {
  const Store = window.KitchenStore;
  const UI = window.KitchenUI;
  const card = document.getElementById("account-card");

  let mode = "signup";
  let selectedRole = "user";

  function renderSignedIn(user) {
    const isAdmin = user.role === "admin";
    card.innerHTML = `
      <div class="form-card-header">
        <span class="eyebrow"><span class="eyebrow-dot"></span> ACTIVE DEMO PROFILE</span>
        <h1>Welcome back, <em>${Store.escapeHtml(user.username)}.</em></h1>
        <p>Signed in locally as <strong>${isAdmin ? "Kitchen Editor (Admin)" : "Home Cook"}</strong> (${Store.escapeHtml(user.email)}).</p>
      </div>
      <div class="hero-cta-row">
        <a class="button button-dark" href="user_page.html">Browse recipes →</a>
        <a class="button button-outline" href="add_recipe.html">Share a recipe</a>
        ${isAdmin ? '<a class="button button-ghost" href="admin_page.html">Open Admin Studio</a>' : ""}
      </div>
      <div class="demo-note" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
        <span>Note: Profile state is stored locally in your browser for portfolio demonstration.</span>
        <button id="sign-out-btn" class="remove-button" type="button">Sign out</button>
      </div>
    `;

    document.getElementById("sign-out-btn")?.addEventListener("click", () => {
      Store.clearUser();
      UI.renderAccountArea();
      UI.showToast("Signed out");
      renderForm();
    });
  }

  function renderForm(errorText = "") {
    const isSignup = mode === "signup";
    card.innerHTML = `
      <div class="form-card-header">
        <span class="eyebrow"><span class="eyebrow-dot"></span> KITCHEN PROFILE</span>
        <h1>${isSignup ? "Join the <em>table.</em>" : "Welcome <em>back.</em>"}</h1>
        <p>${isSignup ? "Create a local profile to personalize your recipe box or try the Kitchen Admin Studio." : "Sign in to switch roles or manage your recipe studio."}</p>
      </div>

      <div class="mode-tabs" role="tablist" aria-label="Account mode">
        <button class="mode-tab ${isSignup ? "active" : ""}" type="button" data-mode="signup" role="tab" aria-selected="${isSignup}">Create account</button>
        <button class="mode-tab ${!isSignup ? "active" : ""}" type="button" data-mode="signin" role="tab" aria-selected="${!isSignup}">Sign in</button>
      </div>

      ${errorText ? `<p class="form-error" role="alert">${Store.escapeHtml(errorText)}</p>` : ""}

      <form id="account-form" novalidate>
        ${
          isSignup
            ? `
          <div class="field">
            <label for="email">Email address</label>
            <input type="email" id="email" name="email" placeholder="you@example.com" required>
          </div>
        `
            : ""
        }

        <div class="field">
          <label for="username">Username</label>
          <input type="text" id="username" name="username" placeholder="e.g. chef_retaj" required>
        </div>

        <div class="${isSignup ? "form-grid" : ""}">
          <div class="field">
            <label for="password">Password</label>
            <input type="password" id="password" name="password" placeholder="At least 6 characters" required>
          </div>
          ${
            isSignup
              ? `
            <div class="field">
              <label for="confirm_password">Confirm password</label>
              <input type="password" id="confirm_password" name="confirm_password" placeholder="Repeat password" required>
            </div>
          `
              : ""
          }
        </div>

        <span class="filter-label" style="margin-top:4px;">CHOOSE YOUR ROLE</span>
        <div class="role-grid">
          <button class="role-option ${selectedRole === "user" ? "is-selected" : ""}" type="button" data-role="user">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#315b45" stroke-width="2" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            <div>
              <strong>Home Cook</strong>
              <span>Browse, save favorites, and submit recipes</span>
            </div>
          </button>
          <button class="role-option ${selectedRole === "admin" ? "is-selected" : ""}" type="button" data-role="admin">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#315b45" stroke-width="2" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
            <div>
              <strong>Kitchen Editor</strong>
              <span>Unlock Admin Studio to edit or remove recipes</span>
            </div>
          </button>
        </div>

        <button class="button button-dark" type="submit" style="width:100%;">
          ${isSignup ? "Create demo profile →" : "Sign in →"}
        </button>
      </form>

      <p class="demo-note">
        Client-side demo authentication: credentials are validated in the browser and stored in <code>localStorage</code> with no external server required.
      </p>
    `;

    card.querySelectorAll("[data-mode]").forEach((tab) => {
      tab.addEventListener("click", () => {
        mode = tab.dataset.mode;
        renderForm();
      });
    });

    card.querySelectorAll("[data-role]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedRole = btn.dataset.role;
        card.querySelectorAll("[data-role]").forEach((el) => {
          el.classList.toggle("is-selected", el.dataset.role === selectedRole);
        });
      });
    });

    document.getElementById("account-form")?.addEventListener("submit", (event) => {
      event.preventDefault();
      const username = document.getElementById("username")?.value.trim() || "";
      const password = document.getElementById("password")?.value || "";
      const email = document.getElementById("email")?.value.trim() || `${username}@kitchenchronicles.local`;
      const confirm = document.getElementById("confirm_password")?.value || "";

      if (isSignup && (!email || !email.includes("@"))) {
        renderForm("Please enter a valid email address.");
        return;
      }
      if (username.length < 2) {
        renderForm("Please enter a username with at least 2 characters.");
        return;
      }
      if (password.length < 6) {
        renderForm("Password must be at least 6 characters.");
        return;
      }
      if (isSignup && password !== confirm) {
        renderForm("Passwords do not match.");
        return;
      }

      const user = { username, email, role: selectedRole };
      Store.setUser(user);
      UI.renderAccountArea();
      UI.showToast(`Signed in as ${username}`);
      renderSignedIn(user);
    });
  }

  const existing = Store.getUser();
  if (existing) {
    renderSignedIn(existing);
  } else {
    renderForm();
  }
})();
