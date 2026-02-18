import { motion } from 'framer-motion';
import useWeather from '../hooks/useWeather';
import { memo } from 'react';

const UnitToggle = memo(function UnitToggle() {
    const { unit, toggleUnit } = useWeather();
    const isCelsius = unit === 'C';

    return (
        <div
            className="relative w-20 h-10 bg-white/20 backdrop-blur-md rounded-full border border-white/10 cursor-pointer shadow-inner flex items-center p-1"
            onClick={toggleUnit}
            role="switch"
            aria-checked={isCelsius}
            aria-label="Toggle temperature unit"
        >
            <motion.div
                className="w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center text-blue-600 font-bold text-xs"
                layout
                transition={{ type: "spring", stiffness: 700, damping: 30 }}
                style={{
                    marginLeft: isCelsius ? '0' : 'auto',
                    marginRight: isCelsius ? 'auto' : '0'
                }}
            >
                °{unit}
            </motion.div>
        </div>
    );
});

export default UnitToggle;
