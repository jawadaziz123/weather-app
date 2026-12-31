import clear from "../assets/weatherIcons/clear.webp";
import cloudy from "../assets/weatherIcons/cloudy.webp";
import mist from "../assets/weatherIcons/mist.webp";
import partlyCloudy from "../assets/weatherIcons/partlyCloudy.webp";
import rain from "../assets/weatherIcons/rain.webp";
//import scatteredClouds from "../assets/weatherIcons/scatteredClouds.webp";
import snow from "../assets/weatherIcons/snow.webp";
import thunderstorm from "../assets/weatherIcons/thunderstorm.webp";

function WeeklyForecast({ forecast, temperature }) {
  if (!forecast) {
    return null;
  }

  const dailyData = Object.groupBy(
    forecast.list,
    (item) => item.dt_txt.split(" ")[0],
  );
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

  const dailyForecast = Object.entries(dailyData).map(([date, items]) => {
    const temperatures = items.map((item) => item.main.temp);

    return {
      date,
      minTemp: Math.round(Math.min(...temperatures)),
      maxTemp: Math.round(Math.max(...temperatures)),
      weather: items[0].weather[0],
    };
  });
  console.log("Daily Forecast:", dailyForecast);

  return (
    <>
      <div className="flex flex-col gap-8 bg-slate-800 rounded-2xl p-7 w-80">
        <h2 className="text-lg font-semibold text-slate-300">7-DAY FORECAST</h2>

        <div className="flex flex-col gap-4">
          {dailyForecast.map((day, index) => (
            <div key={day.date} className="w-full">
              {/* Forecast Row */}
              <div className="flex items-center justify-between w-full">
                <p className="text-sm text-slate-300 w-20">
                  {index === 0
                    ? "Today"
                    : new Date(`${day.date}T12:00:00`).toLocaleDateString(
                        "en-US",
                        { weekday: "short" },
                      )}
                </p>

                <img
                  src={getWeatherIcon(day.weather.id)}
                  alt={day.weather.description}
                  className="w-10 h-10 object-contain"
                />
                <p className="text-sm text-white font-semibold">
                  {Math.round(
                    temperature === "Fahrenheit"
                      ? (day.maxTemp * 9) / 5 + 32
                      : day.maxTemp,
                  )}
                  °{temperature === "Fahrenheit" ? "F" : "C"} /{" "}
                  {Math.round(
                    temperature === "Fahrenheit"
                      ? (day.minTemp * 9) / 5 + 32
                      : day.minTemp,
                  )}
                  °{temperature === "Fahrenheit" ? "F" : "C"}
                </p>
              </div>

              {/* Horizontal Line */}
              {index !== dailyForecast.length - 1 && (
                <hr className="w-full border-slate-600 mt-4" />
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default WeeklyForecast;
