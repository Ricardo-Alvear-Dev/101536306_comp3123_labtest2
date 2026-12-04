import { useEffect, useState } from "react";
import axios from "axios";
import { getWeather } from "../services/weather.service";
import type { WeatherResponse } from "../interfaces/weather.interface";

export const useWeather = (city: string) => {
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    setWeather(null);

    const subscription = getWeather(city).subscribe({
      next: (data) => {
        setWeather(data);
        setLoading(false);
      },
      error: (err) => {
        if (axios.isAxiosError(err) && err.response?.status === 404) {
          setError("City not found. Please enter a valid city.");
        } else {
          setError("Unable to retrieve weather information.");
        }

        setLoading(false);
      },
    });

    return () => subscription.unsubscribe();
  }, [city]);

  return { weather, loading, error };
};
