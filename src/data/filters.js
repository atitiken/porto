export function filterDevlogEntries(entries, activeFilter, query) {
  const q = (query || "").toLowerCase().trim();
  return entries.filter((entry) => {
    const matchesCat = activeFilter === "ALL" || entry.categories.includes(activeFilter);
    if (!matchesCat) return false;
    if (!q) return true;
    const hay = `${entry.id} ${entry.hash} ${entry.date} ${entry.context} ${entry.categories.join(" ")} ${entry.title} ${entry.summary} ${entry.bullets.join(" ")} ${entry.metrics.join(" ")}`.toLowerCase();
    return hay.includes(q);
  });
}

export function filterProjects(projects, category) {
  if (category === "all") return projects.filter((p) => p.category !== "archive");
  return projects.filter((p) => p.category === category);
}
