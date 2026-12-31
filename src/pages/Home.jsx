import { useState, useEffect, useCallback } from "react";
import Sidebar from "../components/Sidebar";
import SearchBar from "../components/SearchBar";
import CurrentWeather from "../components/CurrentWeather";
import WeeklyForecast from "../components/WeeklyForcast";
import HourlyForecast from "../components/HourlyForecast";
import AirConditions from "../components/AirConditions";
import Spinner from "../components/LoadingSpinner";
import Cities from "./Cities";
import Settings from "./Settings";
import {
  getCordinates,
  getCurrentWeather,
  getForecast,
} from "../services/weatherAPI";

const Home = () => {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [recentCities, setRecentCities] = useState(() => {
    const savedCities = localStorage.getItem("recentCities");
    return savedCities ? JSON.parse(savedCities) : [];
  });
  const [selectedCity, setSelectedCity] = useState(null);
  const [temperature, setTemperature] = useState("Celsius");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showCities, setShowCities] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [lastSearchedCity, setLastSearchedCity] = useState("Mingora");
  const [timeFormat, setTimeFormat] = useState("12-hour");
  const [windSpeed, setWindSpeed] = useState("km/h");
  const [pressure, setPressure] = useState("hPa");
  const [precipitation, setPrecipitation] = useState("Millimeters");
  const [distance, setDistance] = useState("Kilometers");

  useEffect(() => {
    localStorage.setItem("recentCities", JSON.stringify(recentCities));
  }, [recentCities]);

  const handleSearch = useCallback(async (city) => {
    if (!city.trim()) {
      setError("Please enter a city name.");
      return;
    }

    try {
      setLastSearchedCity(city);
      setLoading(true);
      setError("");

      const location = await getCordinates(city);
      const { lat, lon } = location;

      const searchedCity = location.name;

      const [currentWeatherData, forecastData] = await Promise.all([
        getCurrentWeather(lat, lon),
        getForecast(lat, lon),
      ]);

      console.log("Current weather response:", currentWeatherData);

      setWeather({
        ...currentWeatherData,
        name: searchedCity,
      });
      setForecast(forecastData);

      const newCity = {
        name: searchedCity,
        lat,
        lon,
        weather: currentWeatherData,
        forecast: forecastData,
      };

      setRecentCities((prevCities) => {
        const filteredCities = prevCities.filter(
          (city) => city.name.toLowerCase() !== searchedCity.toLowerCase(),
        );

        return [newCity, ...filteredCities].slice(0, 6);
      });

      setSelectedCity(newCity);
      setShowCities(false);
    } catch (error) {
      console.error("Weather fetching error:", error);

      if (error.message === "CITY_NOT_FOUND") {
        setError(
          "We couldn't find this city. Please check the spelling and try again.",
        );
      } else if (error.message === "API_ERROR") {
        setError(
          "We're unable to retrieve weather data right now. Please try again in a little while.",
        );
      } else if (error instanceof TypeError) {
        setError(
          "Unable to connect. Please check your internet connection and try again.",
        );
      } else {
        setError("Something went wrong. Please try again later.");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    handleSearch("Mingora");
  }, [handleSearch]);

  return (
    <div className="min-h-screen bg-slate-950 p-4">
      <div className="flex gap-4 min-h-[90vh]">
        <Sidebar
          onCitiesClick={() => {
            setShowCities(true);
            setShowSettings(false);
          }}
          onWeatherClick={() => {
            setShowCities(false);
            setShowSettings(false);
          }}
          onSettingsClick={() => {
            setShowCities(false);
            setShowSettings(true);
          }}
          showCities={showCities}
          showSettings={showSettings}
        />

        <main className="flex flex-1 flex-col gap-4">
          <SearchBar
            onSearch={handleSearch}
            onFocus={() => setShowCities(true)}
          />

          {showSettings ? (
            <Settings
              timeFormat={timeFormat}
              setTimeFormat={setTimeFormat}
              setTemperature={setTemperature}
              setWindSpeed={setWindSpeed}
              windSpeed={windSpeed}
              pressure={pressure}
              setPressure={setPressure}
              precipitation={precipitation}
              setPrecipitation={setPrecipitation}
              temperature={temperature}
              distance={distance}
              setDistance={setDistance}
            />
          ) : showCities ? (
            <Cities
              recentCities={recentCities}
              selectedCity={selectedCity}
              onSelectCity={(city) => {
                handleSearch(city.name);
              }}
              timeFormat={timeFormat}
              error={error}
              temperature={temperature}
              onClose={() => setShowCities(false)}
            />
          ) : (
            <>
              {loading ? (
                <Spinner />
              ) : !error ? (
                <>
                  <CurrentWeather
                    weather={weather}
                    forecast={forecast}
                    temperature={temperature}
                  />
                  <HourlyForecast
                    forecast={forecast}
                    timeFormat={timeFormat}
                    temperature={temperature}
                  />
                  <AirConditions
                    weather={weather}
                    forecast={forecast}
                    windSpeed={windSpeed}
                    pressure={pressure}
                    precipitation={precipitation}
                    distance={distance}
                    temperature={temperature}
                  />
                </>
              ) : null}

              {error && !loading && (
                <div className="flex flex-1 flex-col items-center justify-center text-center gap-4">
                  <h2 className="text-xl font-semibold text-white">
                    Unable to Load Weather
                  </h2>

                  <p className="text-slate-400 max-w-md">{error}</p>

                  <button
                    onClick={() => handleSearch(lastSearchedCity)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
                  >
                    Try Again
                  </button>
                </div>
              )}
            </>
          )}
        </main>

        {!showSettings && !showCities && !loading && !error && (
          <WeeklyForecast forecast={forecast} temperature={temperature} />
        )}
      </div>
    </div>
  );
};

export default Home;
