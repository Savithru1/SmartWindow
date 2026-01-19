import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const parts = [
    { id: 'intake', label: 'Air Intake', color: 'bg-slate-700', desc: 'Draws in polluted outdoor air through a weather-resistant grill.' },
    { id: 'pre', label: 'Pre-Filter', color: 'bg-blue-900', pattern: 'opacity-50', desc: 'Washable mesh capturing large particles like dust, pollen, and insects.' },
    { id: 'hepa', label: 'HEPA Filter', color: 'bg-white', text: 'text-slate-900', desc: 'Medical-grade H13 filtration capturing 99.97% of PM2.5 and bacteria.' },
    { id: 'charcoal', label: 'Activated Carbon', color: 'bg-gray-900', desc: 'Porous carbon layer that absorbs harmful VOCs, odors, and smoke.' },
    { id: 'zeolite', label: 'Zeolite Layer', color: 'bg-amber-900', desc: 'Specialized mineral filter for heavy metal ions and specific gas pollutants.' },
    { id: 'uv', label: 'UV Filter', color: 'bg-indigo-900', desc: 'Ultraviolet light sterilization to neutralize viruses and bacteria.' },
    { id: 'fan', label: 'Centrifugal Fan', color: 'bg-slate-600', spin: true, desc: 'Ultra-quiet brushless motor ensuring consistent airflow.' },
    { id: 'outlet', label: 'Fresh Air Outlet', color: 'bg-accent', desc: 'Releases purified, clean air into your living space.' },
];

const WindowFrameDiagram = () => {
    const [activePart, setActivePart] = useState(null);

    return (
        <div className="flex flex-col xl:flex-row gap-12 items-center justify-center p-8 min-h-[500px]">

            {/* The Diagram */}
            <div className="relative flex items-center gap-2 p-8 bg-slate-800/30 rounded-3xl border border-slate-700 overflow-hidden shadow-2xl">
                {/* Airflow Particles Animation */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
                    {[...Array(10)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute top-1/2 left-0 w-2 h-2 bg-white rounded-full blur-[1px]"
                            initial={{ x: -20, y: (Math.random() - 0.5) * 100, opacity: 0 }}
                            animate={{ x: 600, opacity: [0, 1, 0] }}
                            transition={{
                                duration: 2 + Math.random(),
                                repeat: Infinity,
                                delay: Math.random() * 2,
                                ease: "linear"
                            }}
                        />
                    ))}
                </div>

                {parts.map((part) => (
                    <motion.div
                        key={part.id}
                        onHoverStart={() => setActivePart(part)}
                        onHoverEnd={() => setActivePart(null)}
                        whileHover={{ scale: 1.1, y: -5, zIndex: 10 }}
                        className={`
              relative w-24 h-48 md:w-28 md:h-64 rounded-xl shadow-lg cursor-pointer transition-all duration-300
              flex items-center justify-center text-center p-2
              ${part.color} border border-white/10 ${part.text || 'text-white'}
            `}
                    >
                        {part.spin && (
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0 border-t-4 border-white/30 rounded-full w-20 h-20 m-auto"
                            />
                        )}
                        <span className="font-bold text-sm md:text-base z-10">{part.label}</span>

                        {/* Hover indicator */}
                        {activePart?.id === part.id && (
                            <div className="absolute -bottom-2 w-2 h-2 bg-white rotate-45" />
                        )}
                    </motion.div>
                ))}

                <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12">
                    <WindStream />
                </div>
                <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12">
                    <WindStream color="text-slate-600" />
                </div>
            </div>

            {/* Info Panel */}
            <div className="w-full max-w-md min-h-[200px] flex flex-col justify-center">
                <AnimatePresence mode="wait">
                    {activePart ? (
                        <motion.div
                            key={activePart.id}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="bg-slate-800/80 backdrop-blur border border-slate-600 p-6 rounded-2xl shadow-xl"
                        >
                            <h3 className="text-2xl font-bold text-accent mb-2">{activePart.label}</h3>
                            <p className="text-slate-300 leading-relaxed text-lg">{activePart.desc}</p>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="default"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="bg-slate-800/30 border border-slate-700/50 p-6 rounded-2xl border-dashed flex items-center justify-center text-slate-500 text-center"
                        >
                            <p>Hover over any component of the window frame to see how it works.</p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

        </div>
    );
};

const WindStream = ({ color = "text-accent" }) => (
    <div className={`flex gap-1 ${color} opacity-50`}>
        <motion.div animate={{ x: [0, 20, 0] }} transition={{ repeat: Infinity, duration: 1.5 }} className="w-12 h-1 rounded-full bg-current" />
        <motion.div animate={{ x: [0, 15, 0] }} transition={{ repeat: Infinity, duration: 1.2 }} className="w-8 h-1 rounded-full bg-current" />
        <motion.div animate={{ x: [0, 25, 0] }} transition={{ repeat: Infinity, duration: 1.8 }} className="w-16 h-1 rounded-full bg-current" />
    </div>
);

export default WindowFrameDiagram;
