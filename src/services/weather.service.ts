import axios from "axios";
import { defer, map, type Observable } from "rxjs";
import type { WeatherResponse } from "../interfaces/weather.interface";

const weatherApi = axios.create({
  baseURL: "/api",
  timeout: 15000,
});

export const getWeather = (city: string): Observable<WeatherResponse> => {
  return defer(() =>
    weatherApi.get<WeatherResponse>("/weather", {
      params: {
        q: city.trim(),
      },
    }),
  ).pipe(map((response) => response.data));
};
