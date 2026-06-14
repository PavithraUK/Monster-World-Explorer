import React from "react";
import { useFavorites } from "../../../app/FavoritesContext";

const MonsterCard = React.memo(function MonsterCard({ monster, onSelect }) {
  const { favorites, addFavorite, removeFavorite } = useFavorites();

  const isFavorite = favorites.includes(monster.name);

  const handleFavoriteClick = (e) => {
    e.stopPropagation();

    if (isFavorite) {
      removeFavorite(monster.name);
    } else {
      addFavorite(monster.name);
    }
  };

  const pokemonId = monster.url.split("/").filter(Boolean).pop();
  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`;

  return (
    <div
      onClick={() => onSelect(monster.name)}
      style={{
        border: "1px solid #ddd",
        borderRadius: "12px",
        padding: "16px",
        marginBottom: "12px",
        textAlign: "center",
        cursor: "pointer",
        background: "#fff",
      }}
    >
      <img src={imageUrl} alt={monster.name} width="100" />
      <h3>{monster.name}</h3>

      <button onClick={handleFavoriteClick}>{isFavorite ? "⭐" : "☆"}</button>
    </div>
  );
});

export default MonsterCard;
