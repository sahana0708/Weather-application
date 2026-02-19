
import { getWeatherDescription } from '../utils/weatherCodes';

// Open-Meteo API Service

export const weatherService = {
    getCurrentWeather: async (city) => {
        try {
            // Step 1: Geocoding (Get Lat/Lon)
            const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
            const geoRes = await fetch(geoUrl);
            const geoData = await geoRes.json();

            if (!geoData.results || geoData.results.length === 0) {
                throw new Error("City not found");
            }

            const { latitude, longitude, name, country } = geoData.results[0];

            // Step 2: Weather Data
            const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m,visibility&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=1`;

            const weatherRes = await fetch(weatherUrl);
            const weatherData = await weatherRes.json();
            const current = weatherData.current;

            return {
                city: name,
                country: country,
                temp: Math.round(current.temperature_2m),
                condition: getWeatherDescription(current.weather_code),
                feelsLike: Math.round(current.apparent_temperature),
                humidity: current.relative_humidity_2m,
                windSpeed: Math.round(current.wind_speed_10m),
                uvIndex: "N/A", // Open-Meteo free tier doesn't provide UV in this endpoint easily without extra setup
                visibility: current.visibility ? (current.visibility / 1000).toFixed(1) : "N/A", // Convert meters to km
                weatherCode: current.weather_code,
                isDay: current.is_day
            };

        } catch (error) {
            console.error("Error fetching weather:", error);
            // Fallback to error state data
            return {
                city: city,
                temp: "--",
                condition: "Error: " + error.message,
                feelsLike: "--",
                humidity: "--",
                windSpeed: "--",
                uvIndex: "--",
                visibility: "--",
                weatherCode: 0,
                isDay: 1
            };
        }
    },

    getHistory: async (city) => {
        // Mocking history for now as historical data requires a different API endpoint structure
        // and date manipulation. Keeping it simple for this step.
        return [
            { date: "Yesterday", temp: 15, condition: "Partly Cloudy" },
            { date: "2 days ago", temp: 14, condition: "Cloudy" },
            { date: "3 days ago", temp: 12, condition: "Rain" },
            { date: "4 days ago", temp: 16, condition: "Sunny" },
            { date: "5 days ago", temp: 15, condition: "Mainly clear" },
        ];
    },

    getAllFeatures: async () => {
        return [
            "Real-time Weather (Open-Meteo)",
            "5-Day History (Mock)",
            "Global City Search",
            "No API Key Required",
            "Glassmorphism UI"
        ];
    }
};
