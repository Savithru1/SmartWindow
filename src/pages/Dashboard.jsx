import React from 'react';
import { useIoT } from '../context/IoTContext';
import AQIGauge from '../components/dashboard/AQIGauge';
import StatCard from '../components/dashboard/StatCard';
import { Wind, Thermometer, Droplets, Zap, Activity, CloudFog } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = () => {
    const { aqi, pm25, voc, temp, humidity, airflow, powerConsumption } = useIoT();

    return (
        <div className="space-y-8 pb-10">
            {/* Hero Header */}
            <div className="text-center space-y-2 py-8">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent to-emerald-400"
                >
                    Smart Window-Frame Air Purifier
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-slate-400 text-lg"
                >
                    IoT-powered clean air system integrated at your window
                </motion.p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Col: Source of Truth (AQI) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 }}
                    className="lg:col-span-1 bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6 flex flex-col items-center justify-center shadow-2xl relative overflow-hidden"
                >
                    {/* subtle background animation */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900/50 pointer-events-none" />

                    <h2 className="text-xl font-semibold text-slate-300 mb-4 z-10">Real-time Air Quality</h2>
                    <AQIGauge value={aqi} />

                    <div className="mt-6 text-center z-10 p-4 bg-slate-900/50 rounded-xl w-full">
                        <p className="text-slate-400 text-sm">System Status</p>
                        <p className="text-accent font-medium mt-1 animate-pulse">● System Operational</p>
                    </div>
                </motion.div>

                {/* Right Col: Metrics Grid */}
                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {/* PM2.5 */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                        <StatCard
                            title="PM 2.5"
                            value={pm25}
                            unit="μg/m³"
                            icon={CloudFog}
                            color={pm25 < 35 ? "text-emerald-400" : "text-yellow-400"}
                        />
                    </motion.div>

                    {/* VOCs */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                        <StatCard
                            title="VOC Levels"
                            value={voc}
                            unit="ppb"
                            icon={Activity}
                            color={voc < 200 ? "text-emerald-400" : "text-orange-400"}
                        />
                    </motion.div>

                    {/* Temp */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
                        <StatCard
                            title="Temperature"
                            value={temp}
                            unit="°C"
                            icon={Thermometer}
                            color="text-sky-400"
                        />
                    </motion.div>

                    {/* Humidity */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
                        <StatCard
                            title="Humidity"
                            value={humidity}
                            unit="%"
                            icon={Droplets}
                            color="text-blue-400"
                        />
                    </motion.div>

                    {/* Airflow */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
                        <StatCard
                            title="Airflow Rate"
                            value={airflow}
                            unit="m³/h"
                            icon={Wind}
                            color="text-white"
                        />
                    </motion.div>

                    {/* Power */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}>
                        <StatCard
                            title="Power Usage"
                            value={powerConsumption}
                            unit="W"
                            icon={Zap}
                            color="text-yellow-300"
                        />
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
