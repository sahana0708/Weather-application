
// Map WMO Weather Codes to descriptions and icon names
// https://open-meteo.com/en/docs

export const getWeatherDescription = (code) => {
    const codes = {
        0: "Clear sky",
        1: "Mainly clear",
        2: "Partly cloudy",
        3: "Overcast",
        45: "Fog",
        48: "Depositing rime fog",
        51: "Light drizzle",
        53: "Moderate drizzle",
        55: "Dense drizzle",
        56: "Light freezing drizzle",
        57: "Dense freezing drizzle",
        61: "Slight rain",
        63: "Moderate rain",
        65: "Heavy rain",
        66: "Light freezing rain",
        67: "Heavy freezing rain",
        71: "Slight snow fall",
        73: "Moderate snow fall",
        75: "Heavy snow fall",
        77: "Snow grains",
        80: "Slight rain showers",
        81: "Moderate rain showers",
        82: "Violent rain showers",
        85: "Slight snow showers",
        86: "Heavy snow showers",
        95: "Thunderstorm",
        96: "Thunderstorm with slight hail",
        99: "Thunderstorm with heavy hail"
    };

    return codes[code] || "Unknown";
};

export const getWeatherIconName = (code, isDay = 1) => {
    // 0: Clear, 1-3: Cloudy, 45-48: Fog, 51-55: Drizzle, 61-67: Rain, 71-77: Snow, 80-82: Showers, 95-99: Thunder
    if (code === 0) return isDay ? "Sun" : "Moon";
    if (code >= 1 && code <= 3) return isDay ? "CloudSun" : "CloudMoon";
    if (code >= 45 && code <= 48) return "CloudFog";
    if (code >= 51 && code <= 67) return "CloudRain";
    if (code >= 71 && code <= 77) return "Snowflake";
    if (code >= 80 && code <= 82) return "CloudRain"; // Showers
    if (code >= 85 && code <= 86) return "Snowflake"; // Snow showers
    if (code >= 95 && code <= 99) return "CloudLightning";

    return "Sun"; // Default
};
