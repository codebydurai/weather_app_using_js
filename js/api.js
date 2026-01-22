const API_KEY = "e242f88a1e5bb4329448462e6096aee9";
const BASE_URL = "https://api.openweathermap.org/data/2.5";

export async function fetchWeather(city) {
  const res = await fetch(
    `${BASE_URL}/weather?q=${city}&units=metric&appid=${API_KEY}`
  );

  if (!res.ok) throw new Error("City not found");
  return res.json();
}

export async function fetchForecast(city) {
  const res = await fetch(
    `${BASE_URL}/forecast?q=${city}&units=metric&appid=${API_KEY}`
  );

  if (!res.ok) throw new Error("Forecast error");
  return res.json();
}
