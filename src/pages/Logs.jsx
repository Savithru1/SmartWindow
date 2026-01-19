import React, { useState } from 'react';
import { useIoT } from '../context/IoTContext';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertTriangle, Info, Clock, ShieldCheck, Cpu } from 'lucide-react';

const Logs = () => {
    const { logs } = useIoT();
    const [filter, setFilter] = useState('all'); // all, error, warning

    const getIcon = (severity) => {
        switch (severity) {
            case 'success': return <CheckCircle className="w-5 h-5 text-emerald-400" />;
            case 'warning': return <AlertTriangle className="w-5 h-5 text-yellow-400" />;
            default: return <Info className="w-5 h-5 text-blue-400" />;
        }
    };

    const filteredLogs = logs.filter(l => filter === 'all' || l.severity === filter);

    return (
        <div className="py-8 max-w-5xl mx-auto space-y-8">

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white">System Status & Logs</h1>
                    <p className="text-slate-400">Real-time event tracking and device health</p>
                </div>

                <div className="flex gap-2 p-1 bg-slate-800 rounded-lg">
                    {['all', 'info', 'warning', 'success'].map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-4 py-1.5 rounded-md text-sm font-medium capitalize transition-colors ${filter === f ? 'bg-slate-600 text-white' : 'text-slate-400 hover:text-white'}`}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            {/* Health Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <HealthCard icon={Clock} title="System Uptime" value="14d 03h 12m" sub="Since last reboot" color="text-emerald-400" />
                <HealthCard icon={ShieldCheck} title="Service Status" value="Operational" sub="All systems normal" color="text-blue-400" />
                <HealthCard icon={Cpu} title="Calibration" value="Optimal" sub="Next check: 48h" color="text-purple-400" />
            </div>

            {/* Logs List */}
            <div className="bg-slate-900/50 rounded-3xl border border-slate-700/50 backdrop-blur-sm overflow-hidden">
                <div className="p-4 border-b border-slate-800 font-medium text-slate-400 text-sm flex justify-between">
                    <span>Event Log history</span>
                    <span>Sync active</span>
                </div>
                <div className="divide-y divide-slate-800">
                    <AnimatePresence initial={false}>
                        {filteredLogs.map((log) => (
                            <motion.div
                                key={log.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, height: 0 }}
                                className="p-4 hover:bg-slate-800/50 transition-colors flex gap-4 items-start"
                            >
                                <div className={`mt-1 bg-slate-800 p-2 rounded-full border border-slate-700`}>
                                    {getIcon(log.severity)}
                                </div>
                                <div className="flex-1">
                                    <p className="text-slate-200 font-medium">{log.message}</p>
                                    <p className="text-xs text-slate-500 font-mono mt-1">{new Date(log.timestamp).toLocaleString()}</p>
                                </div>
                                <button className="text-xs text-slate-600 hover:text-slate-400 px-3 py-1 border border-slate-700 rounded hover:bg-slate-800 transition-colors">
                                    Dismiss
                                </button>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                    {filteredLogs.length === 0 && (
                        <div className="p-8 text-center text-slate-500">No logs found for this filter.</div>
                    )}
                </div>
            </div>

        </div>
    );
};

const HealthCard = ({ icon: Icon, title, value, sub, color }) => (
    <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 flex items-center gap-5">
        <div className={`p-4 rounded-xl bg-slate-900 ${color}`}>
            <Icon className="w-8 h-8" />
        </div>
        <div>
            <p className="text-slate-400 text-sm">{title}</p>
            <p className="text-2xl font-bold text-white">{value}</p>
            <p className="text-xs text-slate-500">{sub}</p>
        </div>
    </div>
);

export default Logs;
