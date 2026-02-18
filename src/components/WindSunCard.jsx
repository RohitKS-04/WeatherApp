import { motion } from 'framer-motion';
import useWeather from '../hooks/useWeather';

export default function WindSunCard() {
    const { weatherData } = useWeather();
    if (!weatherData) return null;

    const { current, daily } = weatherData;
    const today = daily && daily.length > 0 ? daily[0] : null;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-2 gap-4 w-full mb-8"
        >
            {/* Wind Compass */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 flex flex-col items-center justify-center shadow-lg relative overflow-hidden group">

                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <span className="text-xs uppercase tracking-widest text-white/60 mb-4">Wind Direction</span>

                <div className="relative w-24 h-24 rounded-full border-2 border-white/20 flex items-center justify-center">
                    <span className="absolute top-1 text-xs text-white/40">N</span>
                    <span className="absolute bottom-1 text-xs text-white/40">S</span>
                    <span className="absolute left-1 text-xs text-white/40">W</span>
                    <span className="absolute right-1 text-xs text-white/40">E</span>

                    <motion.div
                        animate={{ rotate: current.wind_degree }}
                        transition={{ type: "spring", stiffness: 50, damping: 20 }}
                        className="w-full h-full flex items-center justify-center"
                    >
                        <div className="w-1 h-10 bg-gradient-to-t from-transparent to-red-500 rounded-full transfrom -translate-y-3 origin-center relative">
                            <div className="absolute -top-1 -left-1 w-3 h-3 border-l-2 border-t-2 border-red-500 transform rotate-45"></div>
                        </div>
                    </motion.div>

                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-lg font-bold text-white drop-shadow-md">{current.wind_speed}</span>
                    </div>
                </div>
                <span className="mt-2 text-sm text-white/80">km/h</span>
            </div>

            {/* Sun Times */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 flex flex-col items-center justify-around shadow-lg relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="flex flex-col items-center w-full">
                    <div className="flex items-center gap-2 mb-1">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                        <span className="text-sm uppercase tracking-widest text-white/60">Sunrise</span>
                    </div>
                    <span className="text-xl font-bold text-white mb-4">{today?.sunrise || 'N/A'}</span>
                </div>

                <div className="w-full h-px bg-white/10"></div>

                <div className="flex flex-col items-center w-full mt-4">
                    <div className="flex items-center gap-2 mb-1">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 24.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                        </svg>
                        <span className="text-sm uppercase tracking-widest text-white/60">Sunset</span>
                    </div>
                    <span className="text-xl font-bold text-white">{today?.sunset || 'N/A'}</span>
                </div>
            </div>
        </motion.div>
    );
}
