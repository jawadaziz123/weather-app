import { useState } from "react";

function AirConditions({
  weather,
  forecast,
  windSpeed,
  pressure,
  precipitation,
  distance,
  temperature,
}) {
  const [showMore, setShowMore] = useState(false);

  if (!weather || !forecast) {
    return null;
  }
  const speed = weather.wind.speed;
  const feelsLike =
    temperature === "Fahrenheit"
      ? (weather.main.feels_like * 9) / 5 + 32
      : weather.main.feels_like;
  const pressureValue = weather.main.pressure;

  const convertedPressure =
    pressure === "Inches"
      ? pressureValue / 33.8639
      : pressure === "kPa"
        ? pressureValue / 10
        : pressure === "mm"
          ? pressureValue / 1.33322
          : pressureValue;

  const convertedWindSpeed =
    windSpeed === "km/h"
      ? speed * 3.6
      : windSpeed === "Knots"
        ? speed * 1.94384
        : speed;

  const rainChance = Math.round(
    Math.max(...forecast.list.slice(0, 8).map((item) => item.pop)) * 100,
  );
  const rainfall = forecast.list
    .slice(0, 8)
    .reduce((total, item) => total + (item.rain?.["3h"] || 0), 0);

  const convertedRainfall =
    precipitation === "Inches" ? rainfall / 25.4 : rainfall;

  {
    /* Rainfall Amount */
  }
  <div>
    <div className="flex items-center gap-2">
      <span className="text-xl">🌧️</span>
      <p className="text-sm text-slate-400">Rainfall (Next 24h)</p>
    </div>

    <h3 className="text-xl font-bold text-white mt-2">
      {convertedRainfall.toFixed(2)} {precipitation === "Inches" ? "in" : "mm"}
    </h3>
  </div>;
  const sunsetTime = new Date(weather.sys.sunset * 1000).toLocaleTimeString(
    "en-US",
    {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    },
  );

  return (
    <div className="bg-slate-800 rounded-2xl p-6 w-full">
      {/* Top Heading */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-sm font-semibold text-slate-300">
          AIR CONDITIONS {}
        </h2>

        <button
          onClick={() => setShowMore(!showMore)}
          className="text-sm text-white bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          {showMore ? "Show Less" : "Show More"}
        </button>
      </div>

      {/* Two Columns */}
      <div className="grid grid-cols-2 gap-8">
        {/* First Column */}
        <div className="flex flex-col gap-6">
          {/* Real Feel */}
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl">🌡️</span>
              <p className="text-sm text-slate-400">Real Feel</p>
            </div>
            <h3 className="text-xl font-bold text-white mt-2">
              {Math.round(feelsLike)}
              {temperature === "Fahrenheit" ? "°F" : "°C"}
            </h3>
          </div>

          {/* Chance of Rain */}
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl">💧</span>
              <p className="text-sm text-slate-400">Chance of Rain</p>
            </div>
            <h3 className="text-xl font-bold text-white mt-2">{rainChance}%</h3>
          </div>

          {/* Extra: Humidity */}
          {showMore && (
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl">💦</span>
                <p className="text-sm text-slate-400">Humidity</p>
              </div>
              <h3 className="text-xl font-bold text-white mt-2">
                {weather.main.humidity}%
              </h3>
            </div>
          )}

          {/* Extra: Pressure */}
          {showMore && (
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl">⏱️</span>
                <p className="text-sm text-slate-400">Pressure</p>
              </div>
              <h3 className="text-xl font-bold text-white mt-2">
                {convertedPressure.toFixed(1)} {pressure}
              </h3>
            </div>
          )}
        </div>

        {/* Second Column */}
        <div className="flex flex-col gap-6">
          {/* Wind */}
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl">💨</span>
              <p className="text-sm text-slate-400">Wind</p>
            </div>
            <h3 className="text-xl font-bold text-white mt-2">
              {convertedWindSpeed.toFixed(1)} {windSpeed}
            </h3>
          </div>

          {/* UV Index */}
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl">☀️</span>
              <p className="text-sm text-slate-400">UV Index</p>
            </div>
            <h3 className="text-xl font-bold text-white mt-2">5</h3>
          </div>

          {/* Extra: Visibility */}
          {showMore && (
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl">👁️</span>
                <p className="text-sm text-slate-400">Visibility</p>
              </div>
              <h3 className="text-xl font-bold text-white mt-2">
                {(distance === "Miles"
                  ? weather.visibility / 1609.34
                  : weather.visibility / 1000
                ).toFixed(1)}{" "}
                {distance === "Miles" ? "mi" : "km"}
              </h3>
            </div>
          )}

          {/* Extra: Sunset */}
          {showMore && (
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl">🌇</span>
                <p className="text-sm text-slate-400">Sunset</p>
              </div>
              <h3 className="text-xl font-bold text-white mt-2">
                {sunsetTime}
              </h3>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AirConditions;
