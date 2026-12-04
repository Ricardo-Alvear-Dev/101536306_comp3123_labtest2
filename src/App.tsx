import { useEffect, useState } from "react";
import { getWeather } from "./services/weather.service";
import type { WeatherResponse } from "./interfaces/weather.interface";

const App = () => {
  const [weather, setWeather] = useState<WeatherResponse | null>(null);

  const [error, setError] = useState("");

  useEffect(() => {
    const subscription = getWeather("Toronto").subscribe({
      next: (data) => {
        setWeather(data);
      },
      error: () => {
        setError("Unable to retrieve weather data");
      },
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 p-10 text-white">
      <h1 className="text-3xl font-bold mb-6">Weather API Test</h1>

      {error && <p className="text-red-400">{error}</p>}

      {!weather && !error && <p>Loading...</p>}

      {weather && (
        <pre className="bg-slate-900 p-6 rounded-xl overflow-auto">
          {JSON.stringify(weather, null, 2)}
        </pre>
      )}
    </main>
  );
};

export default App;
