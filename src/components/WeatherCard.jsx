import useWeather from '../hooks/useWeather';

export default function WeatherCard({ item, type }) {
    const { unit } = useWeather();
    const isHourly = type === 'hourly';

    // Handle both old maxtemp and new max_temp formats
    const rawTemp = isHourly ? item.temperature : null;
    const rawMax = !isHourly ? (item.max_temp ?? item.maxtemp) : null;
    const rawMin = !isHourly ? (item.min_temp ?? item.mintemp) : null;

    const temp = unit === 'C' ? rawTemp : (rawTemp * 9 / 5) + 32;
    const maxTemp = unit === 'C' ? rawMax : (rawMax * 9 / 5) + 32;
    const minTemp = unit === 'C' ? rawMin : (rawMin * 9 / 5) + 32;

    let iconUrl = '';
    let conditionText = '';
    let displayTime = '';

    if (isHourly) {
        iconUrl = Array.isArray(item.weather_icons) ? item.weather_icons[0] : item.weather_icons;
        conditionText = Array.isArray(item.weather_descriptions) ? item.weather_descriptions[0] : item.weather_descriptions;
        // Backend already formats time to "3 PM" or similar
        displayTime = item.time;
    } else {
        iconUrl = item.icon;
        conditionText = item.condition;
        // Backend formats date "Tue, Oct 10" or checks item.date
        displayTime = item.date;
    }

    // Common glass classes
    const glassClasses = "bg-white/10 backdrop-blur-md border border-white/20 shadow-lg rounded-2xl transition-all duration-300 hover:bg-white/20 hover:scale-105 active:scale-95";

    if (isHourly) {
        return (
            <div className={`${glassClasses} flex flex-col items-center justify-between p-4 min-w-[100px] h-36`}>
                <span className="text-sm font-medium text-white/90 whitespace-nowrap drop-shadow-sm">
                    {displayTime}
                </span>
                {iconUrl && <img
                    src={iconUrl}
                    alt={conditionText}
                    className="w-10 h-10 object-contain my-2 filter drop-shadow-md"
                />}
                <span className="text-lg font-bold text-white drop-shadow-md">
                    {Math.round(temp)}°
                </span>
            </div>
        );
    }

    // Daily Card (List Item style for Weekly)
    return (
        <div className={`${glassClasses} flex items-center justify-between p-4 mb-3 w-full group cursor-default`}>
            <span className="text-lg font-medium text-white/90 w-24 drop-shadow-sm group-hover:text-white transition-colors">
                {displayTime}
            </span>

            <div className="flex items-center flex-1 justify-center gap-2">
                {iconUrl && <img
                    src={iconUrl}
                    alt={conditionText}
                    className="w-10 h-10 object-contain filter drop-shadow-md group-hover:scale-110 transition-transform"
                />}
                <span className="text-sm text-white/60 hidden sm:block truncate max-w-[120px] group-hover:text-white/80 transition-colors">
                    {conditionText}
                </span>
            </div>

            <div className="flex items-center gap-4 w-24 justify-end">
                <span className="text-lg font-bold text-white drop-shadow-sm">
                    {Math.round(maxTemp)}°
                </span>
                <span className="text-lg font-normal text-white/50">
                    {Math.round(minTemp)}°
                </span>
            </div>
        </div>
    );
}
