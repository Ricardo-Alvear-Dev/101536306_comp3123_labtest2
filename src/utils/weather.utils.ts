export const getWeatherIcon = (icon: string): string => {
  return `https://openweathermap.org/img/wn/${icon}@2x.png`;
};

export const formatTemperature = (temperature: number): string => {
  return `${Math.round(temperature)}°C`;
};

export const formatWindSpeed = (speed: number): string => {
  return `${(speed * 3.6).toFixed(1)} km/h`;
};

export const formatVisibility = (visibility: number): string => {
  return `${(visibility / 1000).toFixed(1)} km`;
};

export const formatTime = (timestamp: number, timezone: number): string => {
  return new Date((timestamp + timezone) * 1000).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  });
};

export const getWindDirection = (degree: number): string => {
  const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];

  return directions[Math.round(degree / 45) % 8];
};
