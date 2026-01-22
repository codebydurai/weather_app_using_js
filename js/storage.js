const CITY_KEY = "weather_city";

export function saveCity(city) {
  localStorage.setItem(CITY_KEY, city);
}

export function getCity() {
  return localStorage.getItem(CITY_KEY);
}
