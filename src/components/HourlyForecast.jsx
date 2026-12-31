import clear from "../assets/weatherIcons/clear.webp";
import cloudy from "../assets/weatherIcons/cloudy.webp";
import mist from "../assets/weatherIcons/mist.webp";
import partlyCloudy from "../assets/weatherIcons/partlyCloudy.webp";
import rain from "../assets/weatherIcons/rain.webp";
//import scatteredClouds from "../assets/weatherIcons/scatteredClouds.webp";
import snow from "../assets/weatherIcons/snow.webp";
import thunderstorm from "../assets/weatherIcons/thunderstorm.webp";

function HourlyForecast({ forecast, timeFormat, temperature }) {
  if (!forecast) {
    return null;
  }

  const hourlyData = forecast.list.slice(0, 8);

  const getWeatherIcon = (id) => {
    if (id === 800) return clear;
    if (id === 801 || id === 802) return partlyCloudy;
    if (id === 803 || id === 804) return cloudy;
    if (id >= 200 && id <= 232) return thunderstorm;
    if (id >= 300 && id <= 531) return rain;
    if (id >= 600 && id <= 622) return snow;
    if (id >= 701 && id <= 781) return mist;

    return clear;
  };

  return (
    <div className="bg-slate-800 rounded-2xl p-6 py-8 w-full">
      <h2 className="text-sm font-semibold text-slate-300 mb-6">
        TODAY'S FORECAST
      </h2>

      <div className="grid grid-cols-8">
        {/* Column 1 */}
        {hourlyData.map((item, index) => (
          <div
            key={item.dt}
            className={`flex flex-col items-center gap-3 ${
              index !== 7 ? "border-r border-slate-600" : ""
            }`}
          >
            <p className="text-xs text-slate-400">
              {new Date(item.dt * 1000).toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
                hour12: timeFormat === "12-hour",
              })}
            </p>

            <img
              src={getWeatherIcon(item.weather[0].id)}
              alt={item.weather[0].description}
              className="w-12 h-12 object-contain"
            />

            <p className="text-base font-bold text-white">
              {Math.round(
                temperature === "Fahrenheit"
                  ? (item.main.temp * 9) / 5 + 32
                  : item.main.temp,
              )}
              °{temperature === "Fahrenheit" ? "F" : "C"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HourlyForecast;
