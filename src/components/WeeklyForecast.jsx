import { motion } from 'framer-motion';
import useWeather from '../hooks/useWeather';
import WeatherCard from './WeatherCard';
import SkeletonLoader from './SkeletonLoader';

export default function WeeklyForecast() {
    const { weatherData, loading } = useWeather();
    const daily = weatherData?.daily || [];

    if (loading && !daily.length) {
        return (
            <div className="w-full">
                <h3 className="text-xl font-medium text-white/90 mb-4 px-2 drop-shadow-sm">7-Day Forecast</h3>
                <div className="flex flex-col space-y-3">
                    {[1, 2, 3, 4, 5].map(i => <SkeletonLoader key={i} className="w-full h-20 rounded-2xl" />)}
                </div>
            </div>
        )
    }

    if (!daily.length) return null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="w-full"
        >
            <h3 className="text-xl font-medium text-white/90 mb-4 px-2 drop-shadow-sm">7-Day Forecast</h3>
            <div className="flex flex-col space-y-2">
                {daily.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + (index * 0.1) }}
                        whileHover={{ y: -4, transition: { duration: 0.2 } }}
                    >
                        <WeatherCard item={item} type="daily" />
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}
