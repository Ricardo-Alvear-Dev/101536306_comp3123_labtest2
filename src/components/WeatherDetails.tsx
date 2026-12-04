import {
  Droplets,
  Wind,
  Gauge,
  Eye,
  Cloud,
  Sunrise,
  Sunset,
  MapPin,
  Mountain,
  Waves,
  CloudRain,
  Snowflake,
} from "lucide-react";

import WeatherDetailCard from "./WeatherDetailCard";
import type { WeatherResponse } from "../interfaces/weather.interface";

import {
  formatWindSpeed,
  formatVisibility,
  formatTime,
  getWindDirection,
} from "../utils/weather.utils";

interface WeatherDetailsProps {
  weather: WeatherResponse;
}

const WeatherDetails = ({ weather }: WeatherDetailsProps) => {
  const details = [
    {
      title: "Humidity",
      value: `${weather.main.humidity}%`,
      description: "Relative humidity",
      icon: Droplets,
    },
    {
      title: "Wind Speed",
      value: formatWindSpeed(weather.wind.speed),
      description: `Direction: ${getWindDirection(weather.wind.deg)}`,
      icon: Wind,
    },
    {
      title: "Pressure",
      value: `${weather.main.pressure} hPa`,
      description: "Atmospheric pressure",
      icon: Gauge,
    },
    {
      title: "Visibility",
      value: formatVisibility(weather.visibility),
      description: "Viewing distance",
      icon: Eye,
    },
    {
      title: "Cloud Coverage",
      value: `${weather.clouds.all}%`,
      description: "Cloud coverage percentage",
      icon: Cloud,
    },
    {
      title: "Sunrise",
      value: formatTime(weather.sys.sunrise, weather.timezone),
      description: "Local sunrise time",
      icon: Sunrise,
    },
    {
      title: "Sunset",
      value: formatTime(weather.sys.sunset, weather.timezone),
      description: "Local sunset time",
      icon: Sunset,
    },
    {
      title: "Coordinates",
      value: `${weather.coord.lat.toFixed(2)}, ${weather.coord.lon.toFixed(2)}`,
      description: "Latitude and longitude",
      icon: MapPin,
    },
    {
      title: "Sea Level",
      value:
        weather.main.sea_level !== undefined
          ? `${weather.main.sea_level} hPa`
          : "Unavailable",
      description: "Sea-level pressure",
      icon: Waves,
    },
    {
      title: "Ground Level",
      value:
        weather.main.grnd_level !== undefined
          ? `${weather.main.grnd_level} hPa`
          : "Unavailable",
      description: "Ground-level pressure",
      icon: Mountain,
    },
    {
      title: "Rain",
      value: `${weather.rain?.["1h"] ?? 0} mm`,
      description: "Reported rain in the last hour",
      icon: CloudRain,
    },
    {
      title: "Snow",
      value: `${weather.snow?.["1h"] ?? 0} mm`,
      description: "Reported snow in the last hour",
      icon: Snowflake,
    },
  ];

  return (
    <section>
      <h2 className="text-2xl font-semibold mb-5">Weather Highlights</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {details.map((detail) => (
          <WeatherDetailCard
            key={detail.title}
            title={detail.title}
            value={detail.value}
            description={detail.description}
            icon={detail.icon}
          />
        ))}
      </div>
    </section>
  );
};

export default WeatherDetails;
