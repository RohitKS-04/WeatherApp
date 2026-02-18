import { useState, useEffect } from 'react';
import useWeather from '../hooks/useWeather';
import { motion, AnimatePresence } from 'framer-motion';

export default function SearchBar() {
    const { fetchWeather, fetchWeatherByCoords, favorites, addToFavorites } = useWeather();
    const [query, setQuery] = useState('');
    const [debouncedQuery, setDebouncedQuery] = useState('');

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedQuery(query);
        }, 500);

        return () => {
            clearTimeout(handler);
        };
    }, [query]);

    // Only auto-fetch if significant length, avoiding noise
    useEffect(() => {
        if (debouncedQuery.trim().length > 2) {
            fetchWeather(debouncedQuery);
        }
    }, [debouncedQuery, fetchWeather]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            fetchWeather(query);
        }
    };

    return (
        <div className="w-full max-w-lg mx-auto mb-10">
            <form onSubmit={handleSubmit} className="relative flex items-center mb-4 group">
                <input
                    type="text"
                    placeholder="Search city..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full px-6 py-4 rounded-3xl bg-white/20 backdrop-blur-md text-white placeholder-white/60 border border-white/30 shadow-lg focus:outline-none focus:bg-white/30 focus:border-white/50 transition-all text-lg"
                />
                <div className="absolute right-3 flex gap-2">
                    <button
                        type="button"
                        onClick={fetchWeatherByCoords}
                        className="p-2 text-white/70 hover:text-white transition-colors bg-white/10 hover:bg-white/20 rounded-full"
                        title="Use My Location"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                    </button>
                    <button
                        type="submit"
                        className="p-2 bg-white/20 hover:bg-white/30 rounded-full text-white transition-all shadow-sm border border-white/10"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                            />
                        </svg>
                    </button>
                </div>
            </form>

            <AnimatePresence>
                {favorites.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex gap-3 overflow-x-auto py-2 scrollbar-hide"
                    >
                        {favorites.map(city => (
                            <motion.button
                                key={city}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => { setQuery(city); fetchWeather(city); }}
                                className="px-4 py-1.5 text-sm font-medium bg-white/10 backdrop-blur-sm border border-white/20 rounded-full whitespace-nowrap hover:bg-white/20 transition-colors text-white shadow-sm"
                            >
                                {city}
                            </motion.button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
