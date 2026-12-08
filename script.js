// Format each clock with the visitor's browser and a specific IANA time zone.
const clocks = [
  { id: "new-york", timeZone: "America/New_York" },
  { id: "india", timeZone: "Asia/Kolkata" },
  { id: "germany", timeZone: "Europe/Berlin" },
  // en-AU is used for the abbreviation because en-US returns "GMT+11" instead of AEDT/AEST.
  { id: "australia", timeZone: "Australia/Sydney", zoneLocale: "en-AU" }
];

const formatters = clocks.map(({ timeZone, zoneLocale = "en-US" }) => ({
  time: new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  }),
  date: new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  }),
  zone: new Intl.DateTimeFormat(zoneLocale, {
    timeZone,
    timeZoneName: "short"
  })
}));

function updateClocks() {
  const now = new Date();

  clocks.forEach(({ id }, index) => {
    const formatter = formatters[index];
    const time = document.querySelector(`[data-clock="${id}"]`);
    const date = document.querySelector(`[data-date="${id}"]`);
    const abbreviation = document.querySelector(`[data-zone-abbreviation="${id}"]`);

    time.textContent = formatter.time.format(now);
    date.textContent = formatter.date.format(now);
    abbreviation.textContent = id === "india"
      ? "IST"
      : formatter.zone
        .formatToParts(now)
        .find((part) => part.type === "timeZoneName").value;
  });

  document.querySelector("#current-year").textContent = now.getFullYear();
}

// Align updates to the start of each second instead of drifting over time.
function scheduleNextUpdate() {
  updateClocks();
  const delay = 1000 - (Date.now() % 1000);
  window.setTimeout(scheduleNextUpdate, delay);
}

scheduleNextUpdate();

// Coordinates are hardcoded since this is a small, fixed list of cities (no geocoding call needed).
const weatherCities = [
  { id: "charlotte", label: "Charlotte, NC", lat: 35.2271, lon: -80.8431, timeZone: "America/New_York" },
  { id: "mooresville", label: "Mooresville, NC", lat: 35.5849, lon: -80.8101, timeZone: "America/New_York" }
];

// WMO weather codes -> icon/label. Emoji only: no external icon fonts/CDNs allowed under the CSP.
const weatherCodeMap = {
  0: { icon: "☀️", label: "Clear sky" },
  1: { icon: "🌤️", label: "Mainly clear" },
  2: { icon: "⛅", label: "Partly cloudy" },
  3: { icon: "☁️", label: "Overcast" },
  45: { icon: "🌫️", label: "Fog" },
  48: { icon: "🌫️", label: "Freezing fog" },
  51: { icon: "🌦️", label: "Light drizzle" },
  53: { icon: "🌦️", label: "Drizzle" },
  55: { icon: "🌧️", label: "Dense drizzle" },
  56: { icon: "🌧️", label: "Freezing drizzle" },
  57: { icon: "🌧️", label: "Freezing drizzle" },
  61: { icon: "🌧️", label: "Light rain" },
  63: { icon: "🌧️", label: "Rain" },
  65: { icon: "🌧️", label: "Heavy rain" },
  66: { icon: "🌧️", label: "Freezing rain" },
  67: { icon: "🌧️", label: "Freezing rain" },
  71: { icon: "🌨️", label: "Light snow" },
  73: { icon: "🌨️", label: "Snow" },
  75: { icon: "❄️", label: "Heavy snow" },
  77: { icon: "❄️", label: "Snow grains" },
  80: { icon: "🌦️", label: "Light showers" },
  81: { icon: "🌧️", label: "Showers" },
  82: { icon: "⛈️", label: "Violent showers" },
  85: { icon: "🌨️", label: "Snow showers" },
  86: { icon: "❄️", label: "Heavy snow showers" },
  95: { icon: "⛈️", label: "Thunderstorm" },
  96: { icon: "⛈️", label: "Thunderstorm, hail" },
  99: { icon: "⛈️", label: "Thunderstorm, heavy hail" }
};

function describeWeatherCode(code) {
  return weatherCodeMap[code] ?? { icon: "❓", label: "Unknown" };
}

function buildWeatherUrl({ lat, lon, timeZone }) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    hourly: "temperature_2m,weathercode",
    daily: "temperature_2m_max,temperature_2m_min,weathercode",
    temperature_unit: "fahrenheit",
    timezone: timeZone
  });
  return `https://api.open-meteo.com/v1/forecast?${params.toString()}`;
}

async function fetchCityWeather(city) {
  const response = await fetch(buildWeatherUrl(city));
  if (!response.ok) {
    throw new Error(`Weather request failed: ${response.status}`);
  }
  return response.json();
}

function renderHourlyStrip(city, data, startIndex) {
  const list = document.querySelector(`[data-weather-hourly="${city.id}"]`);
  const slice = data.hourly.time.slice(startIndex, startIndex + 8);

  list.replaceChildren(
    ...slice.map((time, i) => {
      const index = startIndex + i;
      const { icon } = describeWeatherCode(data.hourly.weathercode[index]);
      const hourLabel = new Date(time).toLocaleTimeString("en-US", { hour: "numeric" });

      const li = document.createElement("li");
      const strong = document.createElement("strong");
      strong.textContent = `${Math.round(data.hourly.temperature_2m[index])}°`;
      li.append(hourLabel, document.createElement("br"), icon, document.createElement("br"), strong);
      return li;
    })
  );
}

function renderDailyStrip(city, data) {
  const list = document.querySelector(`[data-weather-daily="${city.id}"]`);

  list.replaceChildren(
    ...data.daily.time.slice(0, 7).map((date, index) => {
      const { icon } = describeWeatherCode(data.daily.weathercode[index]);
      const dayLabel = new Date(date).toLocaleDateString("en-US", { weekday: "short" });

      const li = document.createElement("li");
      const strong = document.createElement("strong");
      strong.textContent = `${Math.round(data.daily.temperature_2m_max[index])}° / ${Math.round(data.daily.temperature_2m_min[index])}°`;
      li.append(dayLabel, document.createElement("br"), icon, document.createElement("br"), strong);
      return li;
    })
  );
}

function renderWeatherNow(city, data) {
  const now = new Date();
  let nowIndex = data.hourly.time.findIndex((time) => new Date(time) >= now);
  if (nowIndex === -1) {
    nowIndex = 0;
  }

  const { icon, label } = describeWeatherCode(data.hourly.weathercode[nowIndex]);
  const temp = data.hourly.temperature_2m[nowIndex];

  document.querySelector(`[data-weather-icon="${city.id}"]`).textContent = icon;
  document.querySelector(`[data-weather-temp="${city.id}"]`).textContent = `${Math.round(temp)}°F`;
  document.querySelector(`[data-weather-condition="${city.id}"]`).textContent = label;
  document.querySelector(`[data-weather-now="${city.id}"]`).classList.remove("weather-error");
  document.querySelector(`[data-weather-updated="${city.id}"]`).textContent =
    `Updated ${now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}`;

  renderHourlyStrip(city, data, nowIndex);
  renderDailyStrip(city, data);
}

function renderWeatherError(city) {
  const now = document.querySelector(`[data-weather-now="${city.id}"]`);
  now.classList.add("weather-error");
  document.querySelector(`[data-weather-condition="${city.id}"]`).textContent = "Weather unavailable right now.";
  document.querySelector(`[data-weather-icon="${city.id}"]`).textContent = "⚠️";
  document.querySelector(`[data-weather-temp="${city.id}"]`).textContent = "";
  document.querySelector(`[data-weather-hourly="${city.id}"]`).replaceChildren();
  document.querySelector(`[data-weather-daily="${city.id}"]`).replaceChildren();
}

async function updateWeather() {
  for (const city of weatherCities) {
    try {
      const data = await fetchCityWeather(city);
      renderWeatherNow(city, data);
    } catch (error) {
      console.error(`Weather fetch failed for ${city.id}:`, error);
      renderWeatherError(city);
    }
  }
}

// Refreshed on an independent interval (not the clock's per-second loop) since weather
// doesn't need second-level freshness.
updateWeather();
window.setInterval(updateWeather, 20 * 60 * 1000);