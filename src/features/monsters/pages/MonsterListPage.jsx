import { useCallback, useEffect, useMemo, useState } from "react";
import useDebounce from "../hooks/useDebounce";
import { useMonsters } from "../hooks/useMonsters";

import MonsterCard from "../components/MonsterCard";
import MonsterDetailPage from "./MonsterDetailPage";
import { useNavigate } from "react-router-dom";
import { useFavorites } from "../../../app/FavoritesContext";

function MonsterListPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const debounceSearch = useDebounce(searchTerm, 500);
  const [page, setPage] = useState(0);
  const limit = 20;
  const offSet = page * limit;
  const navigate = useNavigate();
  const { favorites } = useFavorites();
  const { data, isLoading, error } = useMonsters(limit, offSet);

  const filteredMonsters = useMemo(() => {
    return (
      data?.results?.filter((monster) =>
        monster.name.toLowerCase().includes(debounceSearch.toLowerCase()),
      ) || []
    );
  }, [data, debounceSearch]);

  const handleClick = useCallback((monster) => {
    navigate(`/monster/${monster.name}`);
  }, []);

  if (isLoading) return <h2>Loading...</h2>;

  if (error) return <h2>Error</h2>;

  if (!filteredMonsters?.length) {
    return <h2>No Monster Found</h2>;
  }

  return (
    <div>
      <h1>Monster Explorer</h1>
      <h2>Favorites: {favorites.length}</h2>
      <input
        type="text"
        placeholder="Search Monsters"
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value);
        }}
      />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "16px",
          marginTop: "20px",
        }}
      >
        {filteredMonsters.map((monster) => (
          <MonsterCard
            key={monster.name}
            monster={monster}
            onSelect={() => handleClick(monster)}
          />
        ))}
      </div>

      <button
        disabled={page === 0}
        onClick={(current) => setPage((current) => current - 1)}
      >
        Previous
      </button>
      <button onClick={(current) => setPage((current) => current + 1)}>
        Next
      </button>
    </div>
  );
}

export default MonsterListPage;
