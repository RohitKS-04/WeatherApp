import { useMemo } from 'react';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import useWeather from '../hooks/useWeather';
import { motion } from 'framer-motion';

const ChartTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white/90 backdrop-blur-md p-2 rounded-lg shadow-lg border border-white/20 text-blue-900 text-xs font-bold">
                <p>{payload[0].payload.displayTime || payload[0].payload.time}</p>
                <p>
                    {payload[0].name === "temperature" ? `${Math.round(payload[0].value)}°` : `${payload[0].value}mm`}
                </p>
            </div>
        );
    }
    return null;
};

export default function WeatherCharts() {
    const { weatherData, unit } = useWeather();
    const hourly = weatherData?.hourly || [];

    const chartData = useMemo(() => {
        if (!hourly.length) return [];
        // Take first 12 hours for cleaner chart
        return hourly.slice(0, 12).map(item => {
            let displayTime = item.time;
            // Format time if needed "300" -> "3 PM"
            if (item.time && !item.time.toString().includes(':')) {
                const t = parseInt(item.time, 10);
                const h = Math.floor(t / 100);
                const period = h < 12 ? 'AM' : 'PM';
                const displayH = h % 12 || 12;
                displayTime = `${displayH} ${period}`;
            }

            const temp = unit === 'C' ? item.temperature : (item.temperature * 9 / 5) + 32;
            return {
                ...item,
                displayTime,
                temp: Math.round(temp),
                precip: item.precipitation || item.precip || 0
            };
        });
    }, [hourly, unit]);

    if (!chartData.length) return null;

    return (
        <div className="flex flex-col gap-6 w-full">
            {/* Temperature Chart */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="w-full h-64 bg-white/10 backdrop-blur-md rounded-3xl p-4 border border-white/20 shadow-lg"
            >
                <h3 className="text-white/90 text-sm font-semibold mb-4 px-2">Temperature Trend</h3>
                <ResponsiveContainer width="100%" height="80%">
                    <AreaChart data={chartData}>
                        <defs>
                            <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#ffffff" stopOpacity={0.6} />
                                <stop offset="95%" stopColor="#ffffff" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <XAxis
                            dataKey="displayTime"
                            tick={{ fill: 'white', fontSize: 10, opacity: 0.7 }}
                            tickLine={false}
                            axisLine={false}
                            interval={1}
                        />
                        <Tooltip content={<ChartTooltip />} cursor={{ stroke: 'white', strokeWidth: 1, strokeDasharray: '3 3' }} />
                        <Area
                            type="monotone"
                            dataKey="temp"
                            stroke="#ffffff"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#tempGradient)"
                            name="temperature"
                            animationDuration={1500}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </motion.div>

            {/* Precipitation Chart */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="w-full h-48 bg-white/10 backdrop-blur-md rounded-3xl p-4 border border-white/20 shadow-lg"
            >
                <h3 className="text-white/90 text-sm font-semibold mb-4 px-2">Precipitation (mm)</h3>
                <ResponsiveContainer width="100%" height="80%">
                    <BarChart data={chartData}>
                        <XAxis
                            dataKey="displayTime"
                            tick={{ fill: 'white', fontSize: 10, opacity: 0.7 }}
                            tickLine={false}
                            axisLine={false}
                        />
                        <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgba(255,255,255,0.1)' }} />
                        <Bar
                            dataKey="precip"
                            fill="rgba(255, 255, 255, 0.6)"
                            radius={[4, 4, 0, 0]}
                            name="precipitation"
                            animationDuration={1500}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </motion.div>
        </div>
    );
}
