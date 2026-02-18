import { motion } from 'framer-motion';
import useWeather from '../hooks/useWeather';

export default function CurrentWeather() {
    const { weatherData, unit, favorites, addToFavorites, removeFromFavorites } = useWeather();
    if (!weatherData) return null;

    const { location, current } = weatherData;
    const temp = unit === 'C' ? current.temperature : ((current.temperature * 9 / 5) + 32);
    // Open-Meteo standard call doesn't provide feels_like in current_weather, fallback to temp
    const rawFeelsLike = current.feels_like !== undefined ? current.feels_like : current.temperature;
    const feelsLike = unit === 'C' ? rawFeelsLike : ((rawFeelsLike * 9 / 5) + 32);

    const isFavorite = favorites.includes(location.name);

    // Helper for array based icon/condition returns
    const icon = Array.isArray(current.weather_icons) ? current.weather_icons[0] : current.weather_icons;
    const conditionText = Array.isArray(current.weather_descriptions) ? current.weather_descriptions[0] : current.weather_descriptions;

    const toggleFavorite = () => {
        isFavorite ? removeFromFavorites(location.name) : addToFavorites(location.name);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative flex flex-col items-center justify-center p-8 bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl rounded-3xl mx-auto w-full max-w-lg mb-8"
        >
            <button
                onClick={toggleFavorite}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/40 transition z-10"
                title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill={isFavorite ? "#ef4444" : "none"} viewBox="0 0 24 24" stroke={isFavorite ? "#ef4444" : "currentColor"}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
            </button>

            <div className="flex flex-col items-center text-center">
                <h2 className="text-2xl font-medium text-white/90 mb-1 drop-shadow-sm">
                    {location.name}, {location.country}
                </h2>
                <span className="text-sm font-light text-white/70 tracking-wider mb-6">
                    {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
                </span>

                <div className="mb-2">
                    {icon && (
                        <motion.img
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 200 }}
                            src={icon}
                            alt={conditionText}
                            className="w-24 h-24 object-contain filter drop-shadow-lg animate-float"
                        />
                    )}
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-8xl font-bold text-white tracking-tighter drop-shadow-md mb-2"
                >
                    {Math.round(temp)}°
                </motion.div>

                <p className="text-xl text-white/80 font-medium capitalize mb-8 drop-shadow-sm">
                    {conditionText}
                </p>

                <div className="flex flex-row flex-wrap justify-between w-full border-t border-white/10 pt-6">
                    <div className="flex flex-col items-center flex-1 min-w-[30%] mb-4 sm:mb-0">
                        <span className="text-xs uppercase tracking-widest text-white/60 mb-1">Wind</span>
                        <span className="text-lg font-semibold text-white ml-1">{current.wind_speed} <span className="text-sm font-normal text-white/70">km/h</span></span>
                    </div>
                    {current.humidity !== undefined && (
                        <div className="flex flex-col items-center flex-1 min-w-[30%] mb-4 sm:mb-0 border-l border-r border-white/10">
                            <span className="text-xs uppercase tracking-widest text-white/60 mb-1">Humidity</span>
                            <span className="text-lg font-semibold text-white ml-1">{current.humidity}<span className="text-sm font-normal text-white/70">%</span></span>
                        </div>
                    )}
                    <div className="flex flex-col items-center flex-1 min-w-[30%] mb-4 sm:mb-0">
                        <span className="text-xs uppercase tracking-widest text-white/60 mb-1">Feels Like</span>
                        <span className="text-lg font-semibold text-white ml-1">{Math.round(feelsLike)}°</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
