import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { useMonster } from "../hooks/useMonster";
import SkeletonCard from "../components/SkeletonCard";
import { saveRecentMonster } from "../hooks/useRecentMonsters";

function MonsterDetailPage() {
  const { id } = useParams();

  const { data, isLoading, error } = useMonster(id);
  const pokemonId = data?.species.url.split("/").filter(Boolean).pop();
  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`;

  useEffect(() => {
    if (data?.name) {
      saveRecentMonster(data.name);
    }
  }, [data]);
  if (isLoading) {
    return (
      <>
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </>
    );
  }

  if (error) {
    return (
      <div>
        <h2>Failed to load monsters</h2>

        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    );
  }

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "12px",
        padding: "16px",
        marginBottom: "12px",
        textAlign: "center",
        cursor: "pointer",
        background: "#fff",
        width: "50%",
        margin: "auto",
      }}
    >
      <img src={imageUrl} alt={data.name} width="100" />
      <h3>{data.name}</h3>

      <p>
        Height:
        {data.height}
      </p>

      <p>
        Weight:
        {data.weight}
      </p>

      <h4>Types</h4>

      <div>
        {data.types.map((type) => (
          <ol key={type.type.name}>{type.type.name}</ol>
        ))}
      </div>
    </div>
  );
}

export default MonsterDetailPage;
