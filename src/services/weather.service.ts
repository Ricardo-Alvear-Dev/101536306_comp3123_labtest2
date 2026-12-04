import axios from "axios";
import { defer, map, type Observable } from "rxjs";
import type { WeatherResponse } from "../interfaces/weather.interface";

const weatherApi = axios.create({
  baseURL: import.meta.env.VITE_WEATHER_API_URL,
  timeout: 10000,
  params: {
    appid: import.meta.env.VITE_WEATHER_API_KEY,
    units: "metric",
  },
});

export const getWeather = (city: string): Observable<WeatherResponse> => {
  return defer(() =>
    weatherApi.get<WeatherResponse>("", {
      params: {
        q: city.trim(),
      },
    }),
  ).pipe(map((response) => response.data));
};
