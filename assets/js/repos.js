// Loads public GitHub repos into any element with a data-repos-api attribute.
// Keep this file identical in both repos.
//
//   data-repos-api      GitHub API URL that returns a list of repos
//   data-max            how many to show (optional)
//   data-exclude        JSON array of repo names to hide (case-insensitive)
//   data-fallback       link shown if the API call fails
//   data-count-target   id of an element to fill with the total repo count (optional)
(function () {
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const langColors = { JavaScript: "#f1e05a", TypeScript: "#3178c6", PHP: "#4F5D95", Python: "#3572A5", HTML: "#e34c26", CSS: "#563d7c", Shell: "#89e051", Go: "#00ADD8", Vue: "#41b883" };

  document.querySelectorAll("[data-repos-api]").forEach(grid => {
    const max = parseInt(grid.dataset.max, 10) || Infinity;
    const exclude = JSON.parse(grid.dataset.exclude || "[]").map(x => String(x).toLowerCase());
    const fallback = grid.dataset.fallback || "https://github.com/";
    const countEl = grid.dataset.countTarget ? document.getElementById(grid.dataset.countTarget) : null;

    fetch(grid.dataset.reposApi)
      .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(repos => {
        repos = repos.filter(r => !r.fork && !r.archived && !exclude.includes(r.name.toLowerCase()));
        if (countEl) countEl.textContent = repos.length;
        if (!repos.length) { grid.innerHTML = '<p class="status">No public repositories yet. Check back soon.</p>'; return; }
        grid.innerHTML = repos.slice(0, max).map(r => `
          <div class="card">
            <h3><a href="${esc(r.html_url)}" target="_blank">${esc(r.name)}</a></h3>
            <p>${esc(r.description || "No description provided.")}</p>
            <div class="meta">
              ${r.language ? `<span><i class="dot" style="background:${langColors[r.language] || "var(--accent)"}"></i>${esc(r.language)}</span>` : ""}
              <span>★ ${r.stargazers_count}</span>
              <span>Updated ${new Date(r.pushed_at).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}</span>
            </div>
          </div>`).join("");
      })
      .catch(() => {
        grid.innerHTML = `<p class="status">Couldn't load repositories right now. <a href="${esc(fallback)}">See them on GitHub →</a></p>`;
      });
  });
})();
