import { useRef } from 'react';
import { motion } from 'framer-motion';
import useWeather from '../hooks/useWeather';
import WeatherCard from './WeatherCard';
import SkeletonLoader from './SkeletonLoader';

export default function HourlyForecast() {
    const { weatherData, loading } = useWeather();
    const scrollRef = useRef(null);
    const hourly = weatherData?.hourly || [];

    if (loading && !hourly.length) {
        return (
            <div className="w-full mb-8">
                <h3 className="text-xl font-medium text-white/90 mb-4 px-2 drop-shadow-sm">Hourly Forecast</h3>
                <div className="flex space-x-4 overflow-hidden">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <SkeletonLoader key={i} className="min-w-[100px] h-32 rounded-2xl" />
                    ))}
                </div>
            </div>
        )
    }

    if (!hourly.length) return null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="w-full mb-8"
        >
            <h3 className="text-xl font-medium text-white/90 mb-4 px-2 drop-shadow-sm">Hourly Forecast</h3>

            <div
                ref={scrollRef}
                className="flex overflow-x-auto pb-4 scrollbar-hide snap-x space-x-4 px-2"
            >
                {hourly.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="snap-start shrink-0"
                    >
                        <WeatherCard item={item} type="hourly" />
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}
