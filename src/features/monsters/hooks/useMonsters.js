import { useQuery } from "@tanstack/react-query";

import { getMonsters } from "../services/monsterApi";

export const useMonsters = (limit, offset) => {
  return useQuery({
    queryKey: ["monsters", limit, offset],

    queryFn: () => getMonsters(limit, offset),
  });
};
