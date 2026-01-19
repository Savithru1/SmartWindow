import React from 'react';
import { motion } from 'framer-motion';

const AQIGauge = ({ value }) => {
    // Determine color and label
    let color = '#10B981'; // Green
    let status = 'GOOD';
    let subColor = 'bg-green-500/10 text-green-500';

    if (value > 50) { color = '#FBBF24'; status = 'FAIR'; subColor = 'bg-yellow-500/10 text-yellow-500'; }
    if (value > 100) { color = '#F97316'; status = 'POOR'; subColor = 'bg-orange-500/10 text-orange-500'; }
    if (value > 200) { color = '#EF4444'; status = 'HAZARDOUS'; subColor = 'bg-red-500/10 text-red-500'; }

    // Circle props
    const radius = 80;
    const circumference = 2 * Math.PI * radius;
    const progress = Math.min(value / 300, 1); // max AQI visual cap 300
    const dashoffset = circumference - progress * circumference;

    return (
        <div className="flex flex-col items-center justify-center relative p-8">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-white/5 blur-3xl rounded-full opacity-20" style={{ backgroundColor: color }} />

            <div className="relative w-64 h-64 flex items-center justify-center">
                {/* Track */}
                <svg className="w-full h-full transform -rotate-90">
                    <circle
                        cx="50%" cy="50%" r={radius}
                        stroke="currentColor"
                        strokeWidth="15"
                        fill="transparent"
                        className="text-slate-800"
                    />
                    {/* Progress */}
                    <motion.circle
                        cx="50%" cy="50%" r={radius}
                        stroke={color}
                        strokeWidth="15"
                        fill="transparent"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset: dashoffset }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                    />
                </svg>

                {/* Center Text */}
                <div className="absolute flex flex-col items-center justify-center text-center">
                    <span className="text-slate-400 text-sm font-medium tracking-widest mb-1">AQI</span>
                    <motion.span
                        key={value}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-6xl font-bold text-white tracking-tighter"
                    >
                        {Math.round(value)}
                    </motion.span>
                    <div className={`mt-2 px-3 py-1 rounded-full text-xs font-bold tracking-wider ${subColor}`}>
                        {status}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AQIGauge;
