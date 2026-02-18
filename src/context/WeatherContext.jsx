import { createContext, useState, useEffect, useContext, useCallback } from 'react';
import { getWeatherData } from '../services/weatherService';

const WeatherContext = createContext();

export const WeatherProvider = ({ children }) => {
    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [theme, setTheme] = useState('dark');
    const [unit, setUnit] = useState('C');
    const [favorites, setFavorites] = useState([]);
    const [lastSearchedCity, setLastSearchedCity] = useState(
        localStorage.getItem('lastSearchedCity') || 'Bangalore'
    );

    // Initialize theme and favorites
    useEffect(() => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) setTheme(savedTheme);
        else if (window.matchMedia('(prefers-color-scheme: dark)').matches) setTheme('dark');

        const savedFavorites = JSON.parse(localStorage.getItem('favorites')) || [];
        setFavorites(savedFavorites);
    }, []);

    // Theme effect
    useEffect(() => {
        const root = window.document.documentElement;
        if (theme === 'dark') root.classList.add('dark');
        else root.classList.remove('dark');
        localStorage.setItem('theme', theme);
    }, [theme]);

    // Favorites persistence
    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }, [favorites]);

    const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
    const toggleUnit = () => setUnit((prev) => (prev === 'C' ? 'F' : 'C'));

    const addToFavorites = (city) => {
        if (!favorites.includes(city)) setFavorites([...favorites, city]);
    };

    const removeFromFavorites = (city) => {
        setFavorites(favorites.filter((fav) => fav !== city));
    };

    const fetchWeather = useCallback(async (query) => {
        if (!query) return;
        setLoading(true);
        setError(null);
        try {
            // Check if query is coordinates "lat,lon" (simple check)
            // But usually fetchWeather is called with a city name.
            // Our service handles city names.
            const data = await getWeatherData(query);
            setWeatherData(data);
            if (data.location?.name) {
                localStorage.setItem('lastSearchedCity', data.location.name);
                setLastSearchedCity(data.location.name);
            }
        } catch (err) {
            setError(err.message);
            setWeatherData(null);
        } finally {
            setLoading(false);
        }
    }, []);

    const fetchWeatherByCoords = useCallback(() => {
        if (!navigator.geolocation) {
            setError('Geolocation is not supported by your browser');
            return;
        }

        setLoading(true);
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;
                try {
                    // Import and call the coords specific function from service
                    // Note: We need to import it at the top, assuming it is exported.
                    // Doing dynamic import or assuming it's available via the import at top.
                    // We need to update the import statement at the top of this file too.
                    const { getWeatherByCoords } = await import('../services/weatherService');
                    const data = await getWeatherByCoords(latitude, longitude);
                    setWeatherData(data);
                    // Don't save "Current Location" as last searched city to avoid issues on reload if it's generic
                } catch (err) {
                    setError('Failed to fetch weather for your location');
                } finally {
                    setLoading(false);
                }
            },
            (err) => {
                setError('Unable to retrieve your location');
                setLoading(false);
            }
        );
    }, []);

    // Initial fetch logic
    useEffect(() => {
        // Check if we have a last searched city, else try geolocation or default
        const savedCity = localStorage.getItem('lastSearchedCity');
        if (savedCity) {
            fetchWeather(savedCity);
        } else {
            fetchWeather('Bangalore');
        }
    }, [fetchWeather]);

    return (
        <WeatherContext.Provider
            value={{
                weatherData,
                loading,
                error,
                theme,
                unit,
                favorites,
                toggleTheme,
                toggleUnit,
                fetchWeather,
                fetchWeatherByCoords,
                addToFavorites,
                removeFromFavorites,
            }}
        >
            {children}
        </WeatherContext.Provider>
    );
};

export const useWeatherContext = () => useContext(WeatherContext);
