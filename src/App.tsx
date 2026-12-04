import { useState } from "react";
import { CloudSun, LoaderCircle, AlertCircle } from "lucide-react";

import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import WeatherDetails from "./components/WeatherDetails";
import { useWeather } from "./hooks/useWeather";

const App = () => {
  const [city, setCity] = useState("Toronto");

  const { weather, loading, error } = useWeather(city);

  return (
    <main className="min-h-screen bg-slate-950 text-white px-4 py-8 md:p-10">
      <div className="max-w-5xl mx-auto space-y-8">
        <header className="flex items-center gap-4">
          <div className="bg-blue-500/10 p-3 rounded-2xl">
            <CloudSun size={36} className="text-blue-400" />
          </div>

          <div>
            <h1 className="text-3xl font-bold">Weather Dashboard</h1>

            <p className="text-slate-400 mt-1">
              Explore current weather around the world
            </p>
          </div>
        </header>

        <SearchBar onSearch={setCity} />

        {loading && (
          <div
            role="status"
            className="flex items-center justify-center gap-3 py-20"
          >
            <LoaderCircle size={28} className="animate-spin text-blue-400" />

            <p className="text-slate-300">Loading weather information...</p>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="flex items-center gap-3 bg-red-950/50 border border-red-800 rounded-xl p-5 text-red-300"
          >
            <AlertCircle size={24} />
            <p>{error}</p>
          </div>
        )}

        {weather && !loading && !error && (
          <div className="space-y-8">
            <WeatherCard weather={weather} />
            <WeatherDetails weather={weather} />
          </div>
        )}

        <footer className="border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
          <p>
            Weather data provided by{" "}
            <a
              href="https://openweathermap.org/"
              target="_blank"
              rel="noreferrer"
              className="text-blue-400 hover:underline"
            >
              OpenWeatherMap
            </a>
          </p>

          <p className="mt-2">COMP3123 — Lab Test 2</p>
        </footer>
      </div>
    </main>
  );
};

export default App;
