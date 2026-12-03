
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

export async function getWeatherInfo(city) {
  try {
    const URL =
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

    const response = await fetch(URL);

    if (!response.ok) {
      throw new Error("Weather information not found");
    }

    const jsonResponse = await response.json();

    const weatherInfo = {
      city: jsonResponse.name,
      country: jsonResponse.sys.country,
      temperature: jsonResponse.main.temp,
      tempMin: jsonResponse.main.temp_min,
      tempMax: jsonResponse.main.temp_max,
      humidity: jsonResponse.main.humidity,
      description: jsonResponse.weather[0].description,
      icon: jsonResponse.weather[0].icon,
      windSpeed: jsonResponse.wind.speed
    };

    return weatherInfo;

  } catch (error) {
    console.error("Weather API Error:", error);
    throw error;
  }
}
