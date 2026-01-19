import React from 'react';
import WindowFrameDiagram from '../components/product/WindowFrameDiagram';
import { motion } from 'framer-motion';
import { ShieldAlert, Leaf, Wind } from 'lucide-react';

const Product = () => {
    return (
        <div className="py-8 space-y-20">

            {/* Section 1: Concept */}
            <div className="text-center max-w-3xl mx-auto space-y-4">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl font-bold text-white"
                >
                    How It Works
                </motion.h1>
                <p className="text-slate-400 text-lg">
                    Our patented 5-stage filtration system integrates seamlessly into your window frame, saving space while delivering medical-grade clean air.
                </p>
            </div>

            <div className="w-full overflow-x-auto pb-8 container mx-auto">
                <WindowFrameDiagram />
            </div>

            {/* Section 2: Why It Matters (Pollution Stats) */}
            <div className="bg-slate-900/50 -mx-4 sm:-mx-6 lg:-mx-8 py-16 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-white mb-4">Why It Matters</h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">Urban air pollution is a silent killer. Traditional purifiers are bulky and noisy.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <StatBox
                            icon={ShieldAlert}
                            value="99%"
                            label="of the global population breathes air that exceeds WHO limits."
                            color="text-red-500"
                        />
                        <StatBox
                            icon={Wind}
                            value="Indoor"
                            label="air can be 2-5x more polluted than outdoor air."
                            color="text-yellow-500"
                            sub="5x"
                        />
                        <StatBox
                            icon={Leaf}
                            value="40%"
                            label="improvement in productivity with clean, fresh air."
                            color="text-emerald-500"
                        />
                    </div>
                </div>
            </div>

            {/* Section 3: Benefits Grid */}
            <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl font-bold text-white text-center mb-10">The Smart Advantage</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <BenefitCard
                        title="Zero Floor Space"
                        desc="Unlike bulky towers that clutter your room, our unit hides in the window frame."
                        color="border-blue-500/30"
                    />
                    <BenefitCard
                        title="Continuous Fresh Air"
                        desc="Doesn't just recirculate stale air; it purifies incoming fresh outdoor air."
                        color="border-emerald-500/30"
                    />
                    <BenefitCard
                        title="Silent Operation"
                        desc="Advanced airflow design keeps noise below 25dB for peaceful sleep."
                        color="border-purple-500/30"
                    />
                    <BenefitCard
                        title="Cost Effective"
                        desc="Filters last 2x longer and consume 50% less energy than competitors."
                        color="border-amber-500/30"
                    />
                </div>
            </div>

        </div>
    );
};

const StatBox = ({ icon: Icon, value, label, color, sub }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="bg-slate-800 p-8 rounded-3xl border border-slate-700 text-center flex flex-col items-center hover:bg-slate-750 transition-colors"
    >
        <div className={`p-4 rounded-full bg-slate-900/80 mb-6 ${color}`}>
            <Icon className="w-8 h-8" />
        </div>
        <div className="flex items-baseline gap-1">
            <h3 className={`text-5xl font-bold mb-2 ${color}`}>{sub || value}</h3>
        </div>
        <p className="text-slate-300 font-medium">{label}</p>
    </motion.div>
);

const BenefitCard = ({ title, desc, color }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className={`p-6 rounded-2xl bg-white/5 border ${color} hover:bg-white/10 transition-all cursor-default`}
    >
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-slate-400">{desc}</p>
    </motion.div>
);

export default Product;
