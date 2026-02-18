import { useEffect, useState, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SearchBar from '../components/SearchBar';
import ErrorBoundary from '../components/ErrorBoundary';
import useWeather from '../hooks/useWeather';
import { getWeatherGradient } from '../utils/weatherGradient';
import SkeletonLoader from '../components/SkeletonLoader';
import UnitToggle from '../components/UnitToggle';

// Lazy loading components
const CurrentWeather = lazy(() => import('../components/CurrentWeather'));
const HourlyForecast = lazy(() => import('../components/HourlyForecast'));
const WeeklyForecast = lazy(() => import('../components/WeeklyForecast'));
const WeatherCharts = lazy(() => import('../components/WeatherCharts'));
const WindSunCard = lazy(() => import('../components/WindSunCard'));

export default function Home() {
    const { weatherData, error } = useWeather();
    const [bgGradient, setBgGradient] = useState('bg-gradient-to-br from-blue-400 to-blue-600');

    useEffect(() => {
        if (weatherData) {
            const condition = weatherData.current?.weather_descriptions?.[0];
            const isDay = weatherData.current?.is_day === 'yes' || weatherData.current?.is_day === 1;
            setBgGradient(getWeatherGradient(condition, isDay));
        }
    }, [weatherData]);

    return (
        <div className={`min-h-screen transition-colors duration-1000 ease-in-out ${bgGradient} text-white font-sans overflow-x-hidden`}>
            <div className="min-h-screen backdrop-blur-sm bg-black/10 p-4 md:p-8">
                <div className="max-w-6xl mx-auto">
                    {/* Header */}
                    <header className="flex justify-between items-center mb-10 px-4 pt-4">
                        <h1 className="text-4xl font-bold tracking-tight text-white drop-shadow-lg font-outfit">
                            SkyCast
                        </h1>
                        <UnitToggle />
                    </header>

                    <div className="flex justify-center w-full mb-8">
                        <div className="w-full max-w-xl">
                            <SearchBar />
                        </div>
                    </div>

                    <AnimatePresence mode="wait">
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="bg-red-500/80 backdrop-blur-md text-white p-4 mb-8 rounded-xl shadow-lg border border-red-400/30 text-center mx-auto max-w-2xl"
                            >
                                {error}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <ErrorBoundary>
                        <Suspense fallback={<div className="grid grid-cols-1 lg:grid-cols-12 gap-8"><SkeletonLoader className="lg:col-span-4 h-96" /><SkeletonLoader className="lg:col-span-8 h-96" /></div>}>
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                                {/* Left Column: Current Weather, Wind/Sun */}
                                <div className="lg:col-span-4 flex flex-col gap-8">
                                    <CurrentWeather />
                                    <WindSunCard />
                                    <WeeklyForecast />
                                </div>

                                {/* Right Column: Charts, Hourly */}
                                <div className="lg:col-span-8 flex flex-col gap-8">
                                    <WeatherCharts />
                                    <HourlyForecast />
                                </div>
                            </div>
                        </Suspense>
                    </ErrorBoundary>

                    {/* Footer */}
                    <footer className="mt-12 text-center text-white/40 text-sm py-4">
                        Designed with Recharts & Framer Motion
                    </footer>
                </div>
            </div>
        </div>
    );
}
