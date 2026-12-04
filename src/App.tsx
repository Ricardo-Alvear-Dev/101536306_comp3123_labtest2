import { useState } from "react";
import { CloudSun, LoaderCircle, AlertCircle } from "lucide-react";
import SearchBar from "./components/SearchBar";
import { useWeather } from "./hooks/useWeather";
import { getWeatherIcon, formatTemperature } from "./utils/weather.utils";

const App = () => {
  const [city, setCity] = useState("Toronto");

  const { weather, loading, error } = useWeather(city);

  return (
    <main className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="flex items-center gap-3">
          <CloudSun size={40} className="text-blue-400" />

          <div>
            <h1 className="text-3xl font-bold">Weather Dashboard</h1>

            <p className="text-slate-400">
              Explore current weather around the world
            </p>
          </div>
        </header>

        <SearchBar onSearch={setCity} />

        {loading && (
          <div className="flex justify-center items-center gap-3 p-10">
            <LoaderCircle className="animate-spin text-blue-400" />
            <p>Loading weather information...</p>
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
          <section className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-semibold">
                  {weather.name}, {weather.sys.country}
                </h2>

                <p className="text-6xl font-bold mt-5">
                  {formatTemperature(weather.main.temp)}
                </p>

                <p className="text-slate-300 capitalize mt-3">
                  {weather.weather[0].description}
                </p>
              </div>

              <img
                src={getWeatherIcon(weather.weather[0].icon)}
                alt={weather.weather[0].description}
                className="w-32 h-32"
              />
            </div>
          </section>
        )}
      </div>
    </main>
  );
};

export default App;
