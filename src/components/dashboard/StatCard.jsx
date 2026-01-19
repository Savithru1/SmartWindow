import React, { useEffect, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

const StatCard = ({ title, value, unit, icon: Icon, color = 'text-accent', trend }) => {
    // Animated number logic could be complex, simple spring for now
    // Since values come from context updates, we just display them, 
    // maybe a small motion.span to key changes

    return (
        <motion.div
            whileHover={{ scale: 1.02, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.5)" }}
            className="bg-white/5 backdrop-blur-lg border border-white/10 p-6 rounded-2xl relative overflow-hidden group"
        >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Icon className="w-16 h-16" />
            </div>

            <div className="flex flex-col h-full justify-between relative z-10">
                <div className="flex items-center gap-2 text-slate-400 font-medium text-sm uppercase tracking-wider mb-2">
                    {Icon && <Icon className="w-5 h-5 text-slate-500" />}
                    {title}
                </div>

                <div className="flex items-baseline gap-2">
                    <motion.span
                        key={value} // triggering re-render animation
                        initial={{ opacity: 0.5, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`text-4xl font-bold ${color} font-mono`}
                    >
                        {typeof value === 'number' ? value.toFixed(1) : value}
                    </motion.span>
                    <span className="text-slate-500 font-semibold">{unit}</span>
                </div>

                {trend && (
                    <div className="mt-2 text-xs text-slate-500">
                        {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}% from last hour
                    </div>
                )}
            </div>

            {/* Decorative gradient blob */}
            <div className={`absolute -bottom-4 -left-4 w-24 h-24 bg-gradient-to-tr from-${color.split('-')[1]}-500/20 to-transparent blur-2xl rounded-full`} />
        </motion.div>
    );
};

export default StatCard;
