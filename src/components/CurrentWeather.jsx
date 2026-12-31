//import sun from "../assets/icons/sun.png";
import clear from "../assets/weatherIcons/clear.webp";
import cloudy from "../assets/weatherIcons/cloudy.webp";
import mist from "../assets/weatherIcons/mist.webp";
import partlyCloudy from "../assets/weatherIcons/partlyCloudy.webp";
import rain from "../assets/weatherIcons/rain.webp";
//import scatteredClouds from "../assets/weatherIcons/scatteredClouds.webp";
import snow from "../assets/weatherIcons/snow.webp";
import thunderstorm from "../assets/weatherIcons/thunderstorm.webp";

const getWeatherIcon = (condition) => {
  switch (condition) {
    case "Clear":
      return clear;

    case "Clouds":
      return cloudy;

    case "Mist":
    case "Fog":
    case "Haze":
      return mist;

    case "Rain":
    case "Drizzle":
      return rain;

    case "Snow":
      return snow;

    case "Thunderstorm":
      return thunderstorm;

    default:
      return partlyCloudy;
  }
};

function CurrentWeather({ weather, forecast, temperature }) {
  if (!weather) {
    return null;
  }
  return (
    <div className="flex items-center justify-between w-full p-6">
      {/* Left Side: Weather Information */}
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-semibold text-white">{weather?.name}</h2>

        <p className="text-sm text-slate-400">
          Chance of rain:{" "}
          {forecast ? Math.round(forecast.list[0].pop * 100) : "--"}%
        </p>

        <h1 className="text-5xl font-bold text-white mt-10">
          {Math.round(
            temperature === "Fahrenheit"
              ? (weather.main.temp * 9) / 5 + 32
              : weather.main.temp,
          )}
          °{temperature === "Fahrenheit" ? "F" : "C"}
        </h1>
      </div>

      {/* Right Side: Weather Icon */}
      <div>
        <img
          src={getWeatherIcon(weather.weather[0].main)}
          alt={weather.weather[0].description}
          className="w-28 h-28 object-contain"
        />
      </div>
    </div>
  );
}

export default CurrentWeather;
