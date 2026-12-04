import { MapPin, Thermometer, ArrowUp, ArrowDown } from "lucide-react";
import type { WeatherResponse } from "../interfaces/weather.interface";
import {
  getWeatherIcon,
  formatTemperature,
  formatTime,
} from "../utils/weather.utils";

interface WeatherCardProps {
  weather: WeatherResponse;
}

const WeatherCard = ({ weather }: WeatherCardProps) => {
  return (
    <section className="bg-gradient-to-br from-blue-600 to-indigo-950 rounded-3xl p-8 shadow-xl">
      <div className="flex items-center gap-2 text-blue-100">
        <MapPin size={20} />

        <h2 className="text-2xl font-semibold">
          {weather.name}, {weather.sys.country}
        </h2>
      </div>

      <p className="text-blue-200 mt-2 text-sm">
        Local time: {formatTime(weather.dt, weather.timezone)}
      </p>

      <div className="flex flex-wrap items-center justify-between py-6">
        <div>
          <p className="text-7xl font-bold">
            {formatTemperature(weather.main.temp)}
          </p>

          <p className="text-xl capitalize mt-3">
            {weather.weather[0].description}
          </p>
        </div>

        <img
          src={getWeatherIcon(weather.weather[0].icon)}
          alt={weather.weather[0].description}
          className="w-40 h-40"
        />
      </div>

      <div className="flex flex-wrap gap-6 border-t border-white/20 pt-5">
        <div className="flex items-center gap-2">
          <Thermometer size={20} />
          <span>Feels like {formatTemperature(weather.main.feels_like)}</span>
        </div>

        <div className="flex items-center gap-2">
          <ArrowUp size={20} />
          <span>{formatTemperature(weather.main.temp_max)}</span>
        </div>

        <div className="flex items-center gap-2">
          <ArrowDown size={20} />
          <span>{formatTemperature(weather.main.temp_min)}</span>
        </div>
      </div>
    </section>
  );
};

export default WeatherCard;
