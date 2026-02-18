import { useWeatherContext } from '../context/WeatherContext';
import { useCallback } from 'react';

const useWeather = () => {
    const context = useWeatherContext();

    if (!context) {
        throw new Error('useWeather must be used within a WeatherProvider');
    }

    // Adapt the backend response to what the components expect if necessary
    // Current expectation:
    // weatherData.location
    // weatherData.current
    // weatherData.daily -> mapped from weatherData.forecast
    // weatherData.hourly

    const { weatherData } = context;

    // Create a derived state or just pass through nicely
    let adaptedData = null;
    if (weatherData) {
        adaptedData = {
            ...weatherData,
            // Map forecast to daily for existing components
            daily: weatherData.forecast || weatherData.daily
        };
    }

    return {
        ...context,
        weatherData: adaptedData
    };
};

export default useWeather;
