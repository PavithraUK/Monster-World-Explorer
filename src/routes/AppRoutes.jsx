import { Routes, Route } from "react-router-dom";
import HomePage from "../features/monsters/pages/HomePage";
import MonsterListPage from "../features/monsters/pages/MonsterListPage";
import MonsterDetailPage from "../features/monsters/pages/MonsterDetailPage";
import FavoritesPage from "../features/monsters/pages/FavoritesPage";
import Navbar from "../features/monsters/components/Navbar";
import { useTheme } from "../app/ThemeContext";

function AppRoutes() {
  const { theme } = useTheme();
  return (
    <div className={theme}>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/monsters" element={<MonsterListPage />} />
        <Route path="/monster/:id" element={<MonsterDetailPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
      </Routes>
    </div>
  );
}
export default AppRoutes;
