import { QUERY_KEY } from "@/constants/query-key";
import { addToFavorites } from "@/services/api/favorites";
import { getWeather } from "@/services/api/weather";
import { WeatherData } from "@/types/weather";
import { useMutation, useQuery } from "@tanstack/react-query";

export const useGetWeatherQuery = (
  city: string,
  options?: {
    enabled?: boolean;
    initialData?: WeatherData | undefined;
  },
) => {
  return useQuery<WeatherData>({
    queryKey: [QUERY_KEY.WEATHER, city],
    queryFn: () => getWeather(city).then((res) => res.data),
    ...options,
  });
};

export const useAddToFavoritesQuery = (city: string) => {
  return useMutation({
    mutationFn: () => addToFavorites(city),
    onSuccess: () => {
      console.log("Đã thêm thành phố vào danh sách yêu thích");
    },
    onError: (error: any) => {
      console.log(error.message);
    },
  });
};
