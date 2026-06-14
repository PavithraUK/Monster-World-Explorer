import { useFavorites } from "../../../app/FavoritesContext";

function FavoritesPage() {
  const { favorites } = useFavorites();

  return (
    <>
      <h1>Favorites List</h1>

      {favorites.length === 0 ? (
        <p>No Favorites Yet</p>
      ) : (
        <ul>
          {favorites.map((fav) => (
            <li key={fav}>{fav}</li>
          ))}
        </ul>
      )}
    </>
  );
}

export default FavoritesPage;
