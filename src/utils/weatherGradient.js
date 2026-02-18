export const getWeatherGradient = (condition, isDay) => {
    if (!condition) return 'bg-gradient-to-br from-blue-400 to-blue-600'; // Default

    const text = condition.toLowerCase();

    // Night time overrides
    if (isDay === 0 || isDay === false) {
        return 'bg-gradient-to-br from-gray-900 via-blue-900 to-slate-900';
    }

    if (text.includes('sunny') || text.includes('clear')) {
        return 'bg-gradient-to-br from-blue-400 via-sky-400 to-blue-600';
    }
    if (text.includes('cloud') || text.includes('overcast')) {
        return 'bg-gradient-to-br from-gray-400 via-slate-400 to-gray-600';
    }
    if (text.includes('rain') || text.includes('drizzle') || text.includes('mist')) {
        return 'bg-gradient-to-br from-slate-700 via-gray-700 to-slate-800';
    }
    if (text.includes('snow') || text.includes('ice') || text.includes('blizzard')) {
        return 'bg-gradient-to-br from-blue-100 via-blue-200 to-slate-300';
    }
    if (text.includes('thunder') || text.includes('storm')) {
        return 'bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900';
    }

    return 'bg-gradient-to-br from-blue-400 to-blue-600';
};
