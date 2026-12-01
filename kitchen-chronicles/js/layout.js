/**
 * Shared header navigation, saved count sync, mobile drawer, and toast feedback.
 */
(function () {
  let toastTimer = null;

  function showToast(message) {
    let toast = document.getElementById("kc-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "kc-toast";
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2600);
  }

  function updateSavedBadges() {
    if (!window.KitchenStore) return;
    const count = window.KitchenStore.getSavedIds().length;
    document.querySelectorAll("[data-saved-count]").forEach((el) => {
      el.textContent = String(count);
      el.hidden = count === 0;
    });
  }

  function renderAccountArea() {
    if (!window.KitchenStore) return;
    const user = window.KitchenStore.getUser();
    const { escapeHtml } = window.KitchenStore;
    const target = document.querySelector("[data-account-area]");
    const mobileAccountLink = document.querySelector("[data-mobile-account]");

    if (target) {
      if (user) {
        const isAdmin = user.role === "admin";
        target.innerHTML = `
          ${isAdmin ? '<a class="header-link" href="admin_page.html">Admin studio</a>' : ""}
          <a class="account-pill" href="create_account.html" title="Manage demo profile">
            <span class="account-pill-dot" aria-hidden="true"></span>
            <span>${escapeHtml(user.username)}</span>
          </a>
        `;
      } else {
        target.innerHTML = `<a class="header-link" href="create_account.html">Join the table <span aria-hidden="true">↗</span></a>`;
      }
    }

    if (mobileAccountLink) {
      mobileAccountLink.textContent = user ? `Signed in: ${user.username}` : "Join the table";
    }
  }

  function initMobileNav() {
    const toggle = document.querySelector("[data-nav-toggle]");
    const menu = document.querySelector("[data-mobile-menu]");
    if (!toggle || !menu) return;

    function closeMenu() {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }

    toggle.addEventListener("click", () => {
      const opening = !menu.classList.contains("is-open");
      menu.classList.toggle("is-open", opening);
      toggle.setAttribute("aria-expanded", String(opening));
      document.body.style.overflow = opening ? "hidden" : "";
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.classList.contains("is-open")) {
        closeMenu();
        toggle.focus();
      }
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  function initSharedLayout() {
    updateSavedBadges();
    renderAccountArea();
    initMobileNav();
  }

  window.KitchenUI = {
    initSharedLayout,
    updateSavedBadges,
    renderAccountArea,
    showToast
  };

  document.addEventListener("DOMContentLoaded", initSharedLayout);
})();
