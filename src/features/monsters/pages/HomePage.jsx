function HomePage() {
  const recent = JSON.parse(localStorage.getItem("recentMonsters")) || [];
  return (
    <>
      <h1>Welcome to Monster World Explorer</h1>
      <h3>Recently Viewed</h3>

      <ul>
        {recent.map((monster) => (
          <li key={monster}>{monster}</li>
        ))}
      </ul>
    </>
  );
}
export default HomePage;
