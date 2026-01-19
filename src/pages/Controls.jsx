import React from 'react';
import { useIoT } from '../context/IoTContext';
import { motion } from 'framer-motion';
import { Power, Fan, Smartphone, Gauge } from 'lucide-react';

const Controls = () => {
    const {
        fanSpeed, changeFanSpeed,
        autoMode, toggleAutoMode,
        powerStatus, togglePower,
        targetHumidity, setTargetHumidity,
        aqiRange, setAqiRange,
        powerConsumption
    } = useIoT();

    const speeds = ['off', 'low', 'medium', 'high'];

    return (
        <div className="max-w-4xl mx-auto py-8 space-y-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white">System Controls</h1>
                    <p className="text-slate-400">Manual overrides & configuration</p>
                </div>
                <div className="text-right bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700">
                    <div className="text-xs text-slate-400 uppercase tracking-widest">Current Power</div>
                    <div className="text-2xl font-mono text-yellow-400 font-bold">{powerConsumption} W</div>
                </div>
            </div>

            {/* Main Power & Mode */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Power Toggle Card */}
                <motion.div
                    whileHover={{ scale: 1.01 }}
                    className={`p-6 rounded-3xl border ${powerStatus ? 'bg-accent/10 border-accent/30' : 'bg-slate-800/50 border-slate-700'} relative overflow-hidden transition-colors`}
                >
                    <div className="flex justify-between items-start z-10 relative">
                        <div className="space-y-1">
                            <h3 className="text-xl font-bold text-white">Master Power</h3>
                            <p className="text-sm text-slate-400">{powerStatus ? 'System is Active' : 'System is Standby'}</p>
                        </div>
                        <button
                            onClick={togglePower}
                            className={`w-16 h-16 rounded-full flex items-center justify-center transition-all shadow-lg ${powerStatus ? 'bg-accent text-white shadow-accent/50' : 'bg-slate-700 text-slate-400'}`}
                        >
                            <Power className="w-8 h-8" />
                        </button>
                    </div>
                </motion.div>

                {/* Auto Mode Card */}
                <div className="p-6 bg-slate-800/50 rounded-3xl border border-slate-700">
                    <div className="flex justify-between items-center">
                        <div className="space-y-1">
                            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                <Smartphone className="w-5 h-5 text-sky-400" />
                                Auto Mode
                            </h3>
                            <p className="text-sm text-slate-400">AI optimizes fan based on AQI</p>
                        </div>

                        {/* Toggle Switch */}
                        <button
                            onClick={toggleAutoMode}
                            className={`w-16 h-8 rounded-full p-1 transition-colors relative ${autoMode ? 'bg-sky-500' : 'bg-slate-700'}`}
                        >
                            <motion.div
                                layout
                                className="w-6 h-6 bg-white rounded-full shadow-md"
                                animate={{ x: autoMode ? 32 : 0 }}
                            />
                        </button>
                    </div>
                </div>

            </div>

            {/* Fan Speed Control */}
            <div className={`p-8 bg-slate-800/50 rounded-3xl border border-slate-700 transition-opacity ${!powerStatus ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
                <div className="flex items-center gap-3 mb-6">
                    <Fan className={`w-6 h-6 text-slate-400 ${fanSpeed !== 'off' && powerStatus ? 'animate-spin' : ''}`} style={{ animationDuration: fanSpeed === 'high' ? '0.5s' : fanSpeed === 'medium' ? '1s' : '2s' }} />
                    <h3 className="text-xl font-bold text-white">Fan Speed Override</h3>
                    {autoMode && <span className="text-xs bg-sky-500/20 text-sky-400 px-2 py-1 rounded">AUTO ACTIVE</span>}
                </div>

                <div className="grid grid-cols-4 gap-4 p-1 bg-slate-900 rounded-2xl">
                    {speeds.map((s) => (
                        <button
                            key={s}
                            onClick={() => changeFanSpeed(s)}
                            className={`py-4 rounded-xl font-bold capitalize transition-all relative ${fanSpeed === s ? 'text-white' : 'text-slate-500 hover:text-slate-300'}`}
                        >
                            {fanSpeed === s && (
                                <motion.div
                                    layoutId="activeSpeed"
                                    className="absolute inset-0 bg-slate-700 rounded-xl shadow-sm z-0"
                                />
                            )}
                            <span className="relative z-10">{s}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Humidity Slider */}
            <div className="p-8 bg-slate-800/50 rounded-3xl border border-slate-700">
                <div className="flex justify-between items-end mb-6">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <Gauge className="w-6 h-6 text-blue-400" />
                        Target Humidity
                    </h3>
                    <span className="text-2xl font-bold text-blue-400">{targetHumidity}%</span>
                </div>
                <input
                    type="range"
                    min="30" max="80"
                    value={targetHumidity}
                    onChange={(e) => setTargetHumidity(e.target.value)}
                    className="w-full h-4 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-2">
                    <span>30% (Dry)</span>
                    <span>80% (Humid)</span>
                </div>
            </div>

            {/* AQI Range Control */}
            <div className="p-8 bg-slate-800/50 rounded-3xl border border-slate-700">
                <div className="flex justify-between items-end mb-6">
                    <h3 className="text-xl font-bold text-white">AQI Target Range</h3>
                    <span className="text-xl font-bold text-slate-400">
                        {aqiRange[0]} - {aqiRange[1]}
                    </span>
                </div>

                <div className="space-y-6">
                    <div>
                        <label className="text-sm text-slate-400 mb-2 block">Minimum AQI Threshold</label>
                        <input
                            type="range"
                            min="0" max="300"
                            value={aqiRange[0]}
                            onChange={(e) => {
                                const val = parseInt(e.target.value);
                                if (val <= aqiRange[1] - 10) {
                                    setAqiRange([val, aqiRange[1]]);
                                }
                            }}
                            className="w-full h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                        />
                    </div>
                    <div>
                        <label className="text-sm text-slate-400 mb-2 block">Maximum AQI Threshold</label>
                        <input
                            type="range"
                            min="0" max="300"
                            value={aqiRange[1]}
                            onChange={(e) => {
                                const val = parseInt(e.target.value);
                                if (val >= aqiRange[0] + 10) {
                                    setAqiRange([aqiRange[0], val]);
                                }
                            }}
                            className="w-full h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-red-500"
                        />
                    </div>
                </div>
                <p className="text-xs text-slate-500 mt-4 text-center">
                    System will maintain minimum gap of 10 points between thresholds.
                </p>
            </div>

            {/* Consumables / Filters */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <FilterStatus name="HEPA Filter" percent={85} color="bg-emerald-500" />
                <FilterStatus name="Charcoal Block" percent={62} color="bg-yellow-500" />
                <FilterStatus name="Zeolite Layer" percent={94} color="bg-blue-500" />
            </div>

        </div>
    );
};

const FilterStatus = ({ name, percent, color }) => (
    <div className="p-5 bg-slate-800/30 rounded-2xl border border-slate-700/50">
        <div className="flex justify-between mb-2">
            <span className="text-sm font-medium text-slate-300">{name}</span>
            <span className="text-sm font-bold text-white">{percent}%</span>
        </div>
        <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
            <div style={{ width: `${percent}%` }} className={`h-full ${color}`} />
        </div>
    </div>
);

export default Controls;
