(() => {
  const TARGET_SELECT_ID = "month-select";
  const OPTION_VALUE = "ext-current-transactions";
  const OPTION_LABEL = "[Ext] Current Transactions";
  const APPLIED_MARK = "data-ext-current-transactions-applied";

  function addCurrentTransactionsOption(selectEl) {
    if (!selectEl || selectEl.nodeName !== "SELECT") return;
    if (selectEl.hasAttribute(APPLIED_MARK)) return;

    // Avoid duplicates if the site re-renders options
    const existing = selectEl.querySelector(`option[value="${OPTION_VALUE}"]`);
    if (existing) {
      selectEl.setAttribute(APPLIED_MARK, "true");
      return;
    }

    const option = document.createElement("option");
    option.value = OPTION_VALUE;
    option.textContent = OPTION_LABEL;

    // Insert after placeholder (option with empty value), if present
    const placeholder = selectEl.querySelector('option[value=""]');
    if (placeholder && placeholder.nextSibling) {
      placeholder.parentNode.insertBefore(option, placeholder.nextSibling);
    } else if (placeholder) {
      // Placeholder exists but has no nextSibling (unlikely); just append
      selectEl.appendChild(option);
    } else {
      // No placeholder; insert at the top
      if (selectEl.firstChild) {
        selectEl.insertBefore(option, selectEl.firstChild);
      } else {
        selectEl.appendChild(option);
      }
    }

    selectEl.setAttribute(APPLIED_MARK, "true");
  }

  function tryApplyOnce() {
    const selectEl = document.getElementById(TARGET_SELECT_ID);
    if (selectEl) {
      addCurrentTransactionsOption(selectEl);
      return true;
    }
    return false;
  }

  function isTransactionsRoute() {
    return location.pathname.startsWith("/transactions");
  }

  // Observe the document for SPA updates and modal mounts (persistent)
  const observer = new MutationObserver((mutations) => {
    if (!isTransactionsRoute()) return;
    // Try each mutation batch in case the select exists
    tryApplyOnce();
    // Fast-path: look into added nodes for the select
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (!(node instanceof HTMLElement)) continue;
        if (node.id === "month-select" && node.nodeName === "SELECT") {
          addCurrentTransactionsOption(node);
          continue;
        }
        const found = node.querySelector?.("#month-select");
        if (found) addCurrentTransactionsOption(found);
      }
    }
  });

  observer.observe(document.documentElement || document, {
    childList: true,
    subtree: true,
  });

  // Hook history to detect SPA navigations (home -> transactions)
  (function hookHistory() {
    const origPush = history.pushState;
    const origReplace = history.replaceState;
    history.pushState = function () {
      const ret = origPush.apply(this, arguments);
      window.dispatchEvent(new Event("locationchange"));
      return ret;
    };
    history.replaceState = function () {
      const ret = origReplace.apply(this, arguments);
      window.dispatchEvent(new Event("locationchange"));
      return ret;
    };
    window.addEventListener("popstate", () => {
      window.dispatchEvent(new Event("locationchange"));
    });
    window.addEventListener("locationchange", () => {
      if (isTransactionsRoute()) tryApplyOnce();
    });
  })();

  // Initial attempt
  if (isTransactionsRoute()) tryApplyOnce();
})();
