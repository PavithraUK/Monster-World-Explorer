export function saveRecentMonster(name) {
  const existing = JSON.parse(localStorage.getItem("recentMonsters")) || [];

  const updated = [
    name,
    ...existing.filter((monster) => monster !== name),
  ].slice(0, 5);

  localStorage.setItem("recentMonsters", JSON.stringify(updated));
}
