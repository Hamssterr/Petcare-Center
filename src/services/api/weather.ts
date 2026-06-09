import http from "../http";
import { WeatherData } from "@/types/weather";

export const getWeather = (city: string) => {
  return http.get<WeatherData>(`/weather?city=${city}`);
};
