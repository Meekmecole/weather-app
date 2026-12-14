const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const message = document.getElementById("message");
const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const wind = document.getElementById("wind");

async function getCoordinates(city) {
  const url =
    "https://geocoding-api.open-meteo.com/v1/search?name=" +
    encodeURIComponent(city) +
    "&count=1";

  const response = await fetch(url);
  const data = await response.json();

  if (!data.results) {
    return null;
  }
  return data.results[0];
}

searchBtn.addEventListener("click", async function () {
  const city = cityInput.value.trim();
  if (city === "") return;

  message.textContent = "Searching...";
  cityName.textContent = "";
  temperature.textContent = "";
  wind.textContent = "";

  try {
    const place = await getCoordinates(city);

    if (place === null) {
      message.textContent = "City not found.";
      return;
    }

    const weather = await getWeather(place.latitude, place.longitude);

    message.textContent = "";
    cityName.textContent = place.name + ", " + place.country;
    temperature.textContent = "Temperature: " + weather.temperature_2m + " C";
    wind.textContent = "Wind: " + weather.wind_speed_10m + " km/h";
  } catch (error) {
    message.textContent =
      "Could not get the weather. Check your internet connection. ";
  }
});

async function getWeather(latitude, longitude) {
  const url =
    "https://api.open-meteo.com/v1/forecast?latitude=" +
    latitude +
    "&longitude=" +
    longitude +
    "&current=temperature_2m,wind_speed_10m";

  const response = await fetch(url);
  const data = await response.json();
  return data.current;
}

cityInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    searchBtn.click();
  }
});
