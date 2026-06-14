import { Link } from "react-router-dom";
import { useFavorites } from "../../../app/FavoritesContext";
import { useTheme } from "../../../app/ThemeContext";

function Navbar() {
  const { favorites } = useFavorites();
  const { theme, toggleTheme } = useTheme();

  return (
    <nav
      style={{
        display: "flex",
        gap: "20px",
        padding: "20px",
        borderBottom: "1px solid #ddd",
      }}
    >
      <Link to="/">Home</Link>
      <Link to="/monsters">Monsters List</Link>

      <Link to="/favorites">Favorites ({favorites.length})</Link>
      <button onClick={toggleTheme}>{theme === "light" ? "🌙" : "☀️"}</button>
    </nav>
  );
}

export default Navbar;
