import { useQuery } from "@tanstack/react-query";
import { getMonster } from "../services/monsterApi";

export const useMonster = (monsterName) => {
  return useQuery({
    queryKey: ["monster", monsterName],
    queryFn: () => getMonster(monsterName),
    enabled: !!monsterName,
  });
};
