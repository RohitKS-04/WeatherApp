import axios from 'axios';

// WMO Weather Code Mapping
const getWeatherCondition = (code) => {
    const mapping = {
        0: { text: 'Clear Sky', icon: 'https://cdn.weatherapi.com/weather/64x64/day/113.png' },
        1: { text: 'Mainly Clear', icon: 'https://cdn.weatherapi.com/weather/64x64/day/116.png' },
        2: { text: 'Partly Cloudy', icon: 'https://cdn.weatherapi.com/weather/64x64/day/116.png' },
        3: { text: 'Overcast', icon: 'https://cdn.weatherapi.com/weather/64x64/day/122.png' },
        45: { text: 'Fog', icon: 'https://cdn.weatherapi.com/weather/64x64/day/143.png' },
        48: { text: 'Depositing Rime Fog', icon: 'https://cdn.weatherapi.com/weather/64x64/day/143.png' },
        51: { text: 'Light Drizzle', icon: 'https://cdn.weatherapi.com/weather/64x64/day/266.png' },
        53: { text: 'Moderate Drizzle', icon: 'https://cdn.weatherapi.com/weather/64x64/day/266.png' },
        55: { text: 'Dense Drizzle', icon: 'https://cdn.weatherapi.com/weather/64x64/day/266.png' },
        56: { text: 'Light Freezing Drizzle', icon: 'https://cdn.weatherapi.com/weather/64x64/day/281.png' },
        57: { text: 'Dense Freezing Drizzle', icon: 'https://cdn.weatherapi.com/weather/64x64/day/281.png' },
        61: { text: 'Slight Rain', icon: 'https://cdn.weatherapi.com/weather/64x64/day/176.png' },
        63: { text: 'Moderate Rain', icon: 'https://cdn.weatherapi.com/weather/64x64/day/302.png' },
        65: { text: 'Heavy Rain', icon: 'https://cdn.weatherapi.com/weather/64x64/day/308.png' },
        66: { text: 'Light Freezing Rain', icon: 'https://cdn.weatherapi.com/weather/64x64/day/311.png' },
        67: { text: 'Heavy Freezing Rain', icon: 'https://cdn.weatherapi.com/weather/64x64/day/314.png' },
        71: { text: 'Slight Snow Fall', icon: 'https://cdn.weatherapi.com/weather/64x64/day/326.png' },
        73: { text: 'Moderate Snow Fall', icon: 'https://cdn.weatherapi.com/weather/64x64/day/332.png' },
        75: { text: 'Heavy Snow Fall', icon: 'https://cdn.weatherapi.com/weather/64x64/day/338.png' },
        77: { text: 'Snow Grains', icon: 'https://cdn.weatherapi.com/weather/64x64/day/350.png' },
        80: { text: 'Slight Rain Showers', icon: 'https://cdn.weatherapi.com/weather/64x64/day/353.png' },
        81: { text: 'Moderate Rain Showers', icon: 'https://cdn.weatherapi.com/weather/64x64/day/356.png' },
        82: { text: 'Violent Rain Showers', icon: 'https://cdn.weatherapi.com/weather/64x64/day/359.png' },
        85: { text: 'Slight Snow Showers', icon: 'https://cdn.weatherapi.com/weather/64x64/day/368.png' },
        86: { text: 'Heavy Snow Showers', icon: 'https://cdn.weatherapi.com/weather/64x64/day/371.png' },
        95: { text: 'Thunderstorm', icon: 'https://cdn.weatherapi.com/weather/64x64/day/386.png' },
        96: { text: 'Thunderstorm with Hail', icon: 'https://cdn.weatherapi.com/weather/64x64/day/392.png' },
        99: { text: 'Heavy Thunderstorm with Hail', icon: 'https://cdn.weatherapi.com/weather/64x64/day/395.png' },
    };
    return mapping[code] || { text: 'Unknown', icon: '' };
};

const fetchOpenMeteoData = async (latitude, longitude, name, country) => {
    const weatherResponse = await axios.get('https://api.open-meteo.com/v1/forecast', {
        params: {
            latitude,
            longitude,
            hourly: 'temperature_2m,relativehumidity_2m,weathercode,precipitation,wind_speed_10m',
            daily: 'temperature_2m_max,temperature_2m_min,weathercode,sunrise,sunset',
            current_weather: true,
            timezone: 'auto'
        }
    });

    const data = weatherResponse.data;
    const current = data.current_weather;
    const hourly = data.hourly;
    const daily = data.daily;

    // Find current hour index to get humidity
    const currentHourIndex = hourly.time.findIndex(t => t.startsWith(current.time.substring(0, 13)));
    const safeIndex = currentHourIndex !== -1 ? currentHourIndex : 0;
    const currentHumidity = hourly.relativehumidity_2m ? hourly.relativehumidity_2m[safeIndex] : 50;

    // Transform Hourly Data (Next 24 hours)
    const startIndex = safeIndex;
    const endIndex = startIndex + 24;

    const hourlyFormatted = hourly.time.slice(startIndex, endIndex).map((time, i) => {
        const index = startIndex + i;
        if (index >= hourly.time.length) return null;

        const code = hourly.weathercode[index];
        const condition = getWeatherCondition(code);
        return {
            time: new Date(time).toLocaleTimeString([], { hour: 'numeric', hour12: true }),
            temperature: hourly.temperature_2m[index],
            weather_code: code,
            weather_descriptions: [condition.text],
            weather_icons: [condition.icon],
            precipitation: hourly.precipitation[index],
            wind_speed: hourly.wind_speed_10m[index],
            humidity: hourly.relativehumidity_2m ? hourly.relativehumidity_2m[index] : 0
        };
    }).filter(Boolean);

    // Transform Daily Forecast (Next 7 days)
    const forecastFormatted = daily.time.slice(0, 7).map((date, i) => {
        const code = daily.weathercode[i];
        const condition = getWeatherCondition(code);
        return {
            date: new Date(date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }),
            max_temp: daily.temperature_2m_max[i],
            min_temp: daily.temperature_2m_min[i],
            weather_code: code,
            condition: condition.text,
            icon: condition.icon,
            sunrise: daily.sunrise[i].split('T')[1],
            sunset: daily.sunset[i].split('T')[1]
        };
    });

    const currentCondition = getWeatherCondition(current.weathercode);

    return {
        location: {
            name,
            country,
            latitude,
            longitude
        },
        current: {
            temperature: current.temperature,
            wind_speed: current.windspeed,
            wind_degree: current.winddirection,
            weather_code: current.weathercode,
            weather_descriptions: [currentCondition.text],
            weather_icons: [currentCondition.icon],
            is_day: current.is_day,
            humidity: currentHumidity,
            uv_index: 0,
            feels_like: current.temperature
        },
        hourly: hourlyFormatted,
        daily: forecastFormatted // Used 'daily' key directly to match component expectations
    };
};

export const getWeatherData = async (city) => {
    try {
        if (!city) throw new Error('City is required');

        // Step 1: Geocoding
        const geoResponse = await axios.get('https://geocoding-api.open-meteo.com/v1/search', {
            params: { name: city, count: 1, language: 'en', format: 'json' }
        });

        if (!geoResponse.data.results || geoResponse.data.results.length === 0) {
            throw new Error('City not found');
        }

        const locationData = geoResponse.data.results[0];
        const { latitude, longitude, name, country } = locationData;

        // Step 2: Weather Data
        return await fetchOpenMeteoData(latitude, longitude, name, country);
    } catch (error) {
        throw new Error(error.message || 'Failed to fetch weather data');
    }
};

export const getWeatherByCoords = async (lat, lon) => {
    try {
        // Reverse Geocoding to get name (Optional, defaulting to coordinates or "Current Location")
        // Note: Open-Meteo doesn't have a free simple reverse geocoding API in the same suite easily accessibly strictly for city name like the Search API.
        // We can use a public one or just say "Current Location".
        // For better UX, let's try to just use "My Location" if we can't find a name easily, 
        // OR use a standard free reverse geocoding if permitted. 
        // Let's stick to "My Location" or just `Lat: ..., Lon: ...` to keep it dependency-free.
        // ACTUALLY: We can use BigDataCloud or OpenStreetMap (Nominatim), but they have rate limits.
        // Let's just use "Current Location".

        return await fetchOpenMeteoData(lat, lon, "Current Location", "");
    } catch (error) {
        throw new Error(error.message || 'Failed to fetch weather data');
    }
};
