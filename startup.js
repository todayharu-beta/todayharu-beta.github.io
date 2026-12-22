// Keep an older app.js inert even when it arrives from an old HTTP cache.
(() => {
  const allowed = window.HARU_BETA_OK;
  window.HARU_BETA_OK = false;
  const root = document.documentElement;
  const styles = getComputedStyle(root);
  const files = ["beta-config", "beta-guard", "theme", "schema", "validation", "ledger", "storage", "backup"];
  window.haruReady = allowed && root.dataset.build === "v070a-budget1" &&
    files.every(name => window.haruBuilds?.[name] === "v070a-budget1") &&
    ["base", "journal"].every(name => styles.getPropertyValue("--" + name + "-build").trim() === "v070a-budget1");
})();
