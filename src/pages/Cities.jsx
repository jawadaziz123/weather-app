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

function Cities({
  recentCities,
  selectedCity,
  onSelectCity,
  error,
  timeFormat,
  temperature,
}) {
  return (
    <div className="flex flex-1 gap-4 min-h-0">
      {/* Left: Searched Cities */}
      <div className="flex-1 flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-white">Recent Cities</h2>
        {error && (
          <p className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg p-3 text-sm">
            {error}
          </p>
        )}

        {recentCities.length === 0 ? (
          <p className="text-slate-400 mt-4">No cities searched yet.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {recentCities.map((city) => (
              <div
                key={`${city.name}-${city.lat}-${city.lon}`}
                onClick={() => onSelectCity(city)}
                className={`p-5 rounded-2xl cursor-pointer transition ${
                  selectedCity?.name === city.name
                    ? "bg-slate-700 border border-blue-500"
                    : "bg-slate-800 hover:bg-slate-700"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-white text-lg font-semibold">
                      {city.name}
                    </h3>
                    <p className="text-slate-400 text-sm">
                      {new Date(
                        Date.now() + city.weather.timezone * 1000,
                      ).toLocaleTimeString("en-US", {
                        timeZone: "UTC",
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: timeFormat === "12-hour",
                      })}
                    </p>

                    <p className="text-slate-400 text-sm mt-2">
                      {city.weather.weather[0].description}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <img
                      src={getWeatherIcon(city.weather.weather[0].main)}
                      alt={city.weather.weather[0].description}
                      className="w-12 h-12 object-contain"
                    />

                    <span className="text-white text-2xl font-semibold">
                      {Math.round(
                        temperature === "Fahrenheit"
                          ? (city.weather.main.temp * 9) / 5 + 32
                          : city.weather.main.temp,
                      )}
                      °{temperature === "Fahrenheit" ? "F" : "C"}
                    </span>
                  </div>
                </div>

                <p className="text-slate-400 text-sm mt-2">
                  {Math.round(
                    temperature === "Fahrenheit"
                      ? (city.weather.main.temp * 9) / 5 + 32
                      : city.weather.main.temp,
                  )}
                  °{temperature === "Fahrenheit" ? "F" : "C"}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right: Selected City Details */}
      <div className="w-[380px] shrink-0 bg-slate-800 rounded-2xl p-6">
        <div className="flex items-center justify-between">
          {/* Left: City information */}
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-bold text-white">
              {selectedCity.name}
            </h2>

            <p className="text-sm text-slate-400">
              {selectedCity.weather.weather[0].description}
            </p>

            <h2 className="text-5xl font-bold text-white mt-2">
              {Math.round(
                temperature === "Fahrenheit"
                  ? (selectedCity.weather.main.temp * 9) / 5 + 32
                  : selectedCity.weather.main.temp,
              )}
              °{temperature === "Fahrenheit" ? "F" : "C"}
            </h2>
          </div>

          {/* Right: Weather icon */}
          <img
            src={getWeatherIcon(selectedCity.weather.weather[0].main)}
            alt={selectedCity.weather.weather[0].description}
            className="w-24 h-24 object-contain"
          />
        </div>
        {/* 3-Hour Forecast */}
        <div className="mt-8 border-t border-slate-600 pt-5">
          <h3 className="text-sm font-semibold text-slate-300 mb-5">
            HOURLY FORECAST
          </h3>

          <div className="grid grid-cols-3">
            {selectedCity.forecast.list.slice(0, 3).map((item, index) => (
              <div
                key={item.dt}
                className={`flex flex-col items-center gap-3 ${
                  index !== 2 ? "border-r border-slate-600" : ""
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
                  src={getWeatherIcon(item.weather[0].main)}
                  alt={item.weather[0].description}
                  className="w-10 h-10 object-contain"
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
        {/* Next 3 Days Forecast */}
        <div className="mt-8 border-t border-slate-600 pt-5">
          <h3 className="text-sm font-semibold text-slate-300 mb-4">
            NEXT 3 DAYS
          </h3>

          <div className="flex flex-col gap-4">
            {selectedCity.forecast.list
              .filter((item) => item.dt_txt.includes("12:00:00"))
              .slice(0, 3)
              .map((item, index) => (
                <div
                  key={item.dt}
                  className="flex items-center justify-between"
                >
                  <p className="text-sm text-white w-24">
                    {index === 0
                      ? "Today"
                      : index === 1
                        ? "Tomorrow"
                        : new Date(item.dt * 1000).toLocaleDateString("en-US", {
                            weekday: "long",
                          })}
                  </p>

                  <img
                    src={getWeatherIcon(item.weather[0].main)}
                    alt={item.weather[0].description}
                    className="w-9 h-9 object-contain"
                  />

                  <p className="text-sm font-semibold text-white">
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
      </div>
    </div>
  );
}

export default Cities;
