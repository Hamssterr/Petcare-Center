import http from "../http";

export const addToFavorites = (city: string) => {
  return http.post("/favorites", { city });
};
