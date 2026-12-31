
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org";

export const getCordinates = async (city) => {
  const response = await fetch(
    `${BASE_URL}/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=1&appid=${API_KEY}`
  );

  if (!response.ok) {
    throw new Error("API_ERROR");
  }

  const data = await response.json();

  // Check whether the API found the city
  if (data.length === 0) {
    throw new Error("CITY_NOT_FOUND");
  }

  return data[0];
};

export const getCurrentWeather = async (lat, lon) => {
  const response = await fetch(
    `${BASE_URL}/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
  );

  if (!response.ok) {
    throw new Error("API_ERROR");
  }

  return await response.json();
};

export const getForecast = async (lat, lon) => {
  const response = await fetch(
    `${BASE_URL}/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
  );

  if (!response.ok) {
    throw new Error("API_ERROR");
  }

  return await response.json();
};
