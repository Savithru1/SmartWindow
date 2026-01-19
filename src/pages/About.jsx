import React from 'react';
import { Github, Linkedin, Mail, Code, Database, Globe } from 'lucide-react';

const About = () => {
    return (
        <div className="py-8 max-w-4xl mx-auto space-y-12">

            <div className="text-center space-y-4">
                <h1 className="text-4xl font-bold text-white">About The Project</h1>
                <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                    The Smart Window-Frame Air Purifier is a capstone engineering project designed to revolutionize urban air quality management through seamless integration and smart technology.
                </p>
            </div>

            {/* Profile / Project Info */}
            <div className="bg-slate-800/30 rounded-3xl p-8 border border-slate-700/50 flex flex-col md:flex-row items-center gap-8">
                <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-accent to-blue-500 shadow-xl flex items-center justify-center text-4xl overflow-hidden">
                    👨‍🎓
                </div>
                <div className="text-center md:text-left space-y-2">
                    <h2 className="text-2xl font-bold text-white">The AtmosGrid</h2>
                    <p className="text-accent font-medium">Team Lead - Savithru Dhulipala</p>
                    <p className="text-slate-400 text-sm">Capstone Project 2026</p>

                    <div className="flex justify-center md:justify-start gap-4 pt-4">
                        <SocialLink icon={Linkedin} href="#" />
                        <SocialLink icon={Github} href="#" />
                        <SocialLink icon={Mail} href="#" />
                    </div>
                </div>
            </div>

            {/* Tech Stack */}
            <div className="space-y-6">
                <h3 className="text-2xl font-bold text-white border-l-4 border-accent pl-4">Technologies Used</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800">
                        <h4 className="text-lg font-bold text-slate-300 mb-4 flex items-center gap-2">
                            <Code className="w-5 h-5 text-purple-400" /> Frontend & Software
                        </h4>
                        <div className="flex flex-wrap gap-2">
                            {['React.js', 'Vite', 'TailwindCSS', 'Framer Motion', 'Recharts'].map(t => (
                                <span key={t} className="px-3 py-1 bg-purple-500/10 text-purple-400 rounded-full text-sm border border-purple-500/20">{t}</span>
                            ))}
                        </div>
                    </div>

                    <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800">
                        <h4 className="text-lg font-bold text-slate-300 mb-4 flex items-center gap-2">
                            <Database className="w-5 h-5 text-emerald-400" /> IoT & Hardware
                        </h4>
                        <div className="flex flex-wrap gap-2">
                            {['ESP32', 'Arduino IDE', 'MQTT', 'PMS5003 Sensor', 'MQ135 Sensor', 'DHT22'].map(t => (
                                <span key={t} className="px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-sm border border-emerald-500/20">{t}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Demo Video Area */}
            <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white border-l-4 border-blue-500 pl-4">Product Demo</h3>
                <div className="aspect-video bg-black rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
                    <video
                        className="w-full h-full object-cover"
                        controls
                        playsInline
                    >
                        <source src="/demo.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                </div>
            </div>

        </div>
    );
};

const SocialLink = ({ icon: Icon, href }) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-accent hover:text-white transition-all hover:-translate-y-1"
    >
        <Icon className="w-5 h-5" />
    </a>
);

export default About;
