import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const IoTContext = createContext();

export const useIoT = () => useContext(IoTContext);

export const IoTProvider = ({ children }) => {
    // Sensor Data
    const [aqi, setAqi] = useState(45);
    const [pm25, setPm25] = useState(12);
    const [voc, setVoc] = useState(50);
    const [temp, setTemp] = useState(24);
    const [humidity, setHumidity] = useState(45);
    const [airflow, setAirflow] = useState(0);

    // System Controls
    const [fanSpeed, setFanSpeed] = useState('auto'); // off, low, medium, high, auto
    const [autoMode, setAutoMode] = useState(true);
    const [powerStatus, setPowerStatus] = useState(true);
    const [targetHumidity, setTargetHumidity] = useState(50);
    const [aqiRange, setAqiRange] = useState([50, 150]);
    const [powerConsumption, setPowerConsumption] = useState(12); // Watts

    // Logs
    const [logs, setLogs] = useState([
        { id: 1, timestamp: new Date().toISOString(), message: 'System startup initiated', severity: 'info' },
        { id: 2, timestamp: new Date(Date.now() - 5000).toISOString(), message: 'Connected to AWS IoT Core', severity: 'success' },
    ]);

    const addLog = useCallback((message, severity = 'info') => {
        setLogs(prev => [{ id: Date.now(), timestamp: new Date().toISOString(), message, severity }, ...prev].slice(0, 50));
    }, []);

    // Simulate Sensor Fluctuations
    useEffect(() => {
        if (!powerStatus) return;

        const interval = setInterval(() => {
            setPm25(prev => Math.max(5, Math.min(250, prev + (Math.random() - 0.5) * 5)));
            setVoc(prev => Math.max(0, Math.min(500, prev + (Math.random() - 0.5) * 10)));
            setTemp(prev => Math.max(18, Math.min(35, prev + (Math.random() - 0.5) * 0.5)));
            setHumidity(prev => Math.max(30, Math.min(80, prev + (Math.random() - 0.5) * 2)));
        }, 3000);

        return () => clearInterval(interval);
    }, [powerStatus]);

    // Derive AQI from PM2.5 (Simplified)
    useEffect(() => {
        let calculatedAqi = pm25 * 2; // Rough approximation
        if (pm25 > 35) calculatedAqi = 100 + (pm25 - 35) * 2;
        setAqi(Math.round(calculatedAqi));
    }, [pm25]);

    // Handle Fan Speed & Power Logic
    useEffect(() => {
        let targetAirflow = 0;
        let targetPower = 2; // Standby

        if (powerStatus) {
            if (fanSpeed === 'off') {
                targetAirflow = 0;
                targetPower = 4; // Idle
            } else if (fanSpeed === 'low') {
                targetAirflow = 120;
                targetPower = 15;
            } else if (fanSpeed === 'medium') {
                targetAirflow = 240;
                targetPower = 28;
            } else if (fanSpeed === 'high') {
                targetAirflow = 450;
                targetPower = 45;
            } else if (fanSpeed === 'auto') {
                // Auto logic based on AQI
                if (aqi < 50) { targetAirflow = 120; targetPower = 15; } // Low
                else if (aqi < 100) { targetAirflow = 240; targetPower = 28; } // Med
                else { targetAirflow = 450; targetPower = 45; } // High
            }
        }

        // Smooth transition simulation could be here, but direct set for now
        setAirflow(targetAirflow);
        setPowerConsumption(targetPower);

    }, [fanSpeed, powerStatus, aqi]);

    // Toggle helpers
    const togglePower = () => {
        setPowerStatus(prev => {
            const newState = !prev;
            addLog(`System power turned ${newState ? 'ON' : 'OFF'}`, 'warning');
            return newState;
        });
    };

    const changeFanSpeed = (speed) => {
        setFanSpeed(speed);
        if (speed !== 'auto') setAutoMode(false);
        else setAutoMode(true);
        addLog(`Fan speed set to ${speed.toUpperCase()}`, 'info');
    };

    const toggleAutoMode = () => {
        setAutoMode(prev => {
            const newState = !prev;
            setFanSpeed(newState ? 'auto' : 'medium');
            addLog(`Auto mode ${newState ? 'ENABLED' : 'DISABLED'}`, 'info');
            return newState;
        });
    };

    return (
        <IoTContext.Provider value={{
            aqi, pm25, voc, temp, humidity, airflow,
            fanSpeed, autoMode, powerStatus, powerConsumption, targetHumidity,
            setTargetHumidity, togglePower, changeFanSpeed, toggleAutoMode,
            aqiRange, setAqiRange,
            logs, addLog
        }}>
            {children}
        </IoTContext.Provider>
    );
};
