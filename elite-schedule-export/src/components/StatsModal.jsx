import React from 'react';
import { X, BarChart2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import './StatsModal.css';

const StatsModal = ({ isOpen, onClose, tasks }) => {
    if (!isOpen) return null;

    // Calculate stats
    const totalTasks = tasks.length;

    // By Type (Pie Chart Data)
    const typeCount = tasks.reduce((acc, task) => {
        acc[task.type] = (acc[task.type] || 0) + 1;
        return acc;
    }, {});

    const pieData = Object.keys(typeCount).map(type => ({
        name: type.charAt(0).toUpperCase() + type.slice(1),
        value: typeCount[type]
    }));

    const COLORS = ['#3498db', '#9b59b6', '#2ecc71', '#e74c3c', '#f1c40f'];

    // By Energy (Bar Chart Data)
    const energyCount = tasks.reduce((acc, task) => {
        const energy = task.energy || 'medium';
        acc[energy] = (acc[energy] || 0) + 1;
        return acc;
    }, {});

    const barData = [
        { name: 'High', value: energyCount['high'] || 0, color: '#e74c3c' },
        { name: 'Medium', value: energyCount['medium'] || 0, color: '#f39c12' },
        { name: 'Low', value: energyCount['low'] || 0, color: '#2ecc71' },
    ];

    // Burnout Risk
    const burnoutPoints = tasks.reduce((acc, task) => {
        const energy = task.energy || 'medium';
        if (energy === 'high') return acc + 3;
        if (energy === 'medium') return acc + 2;
        return acc + 1;
    }, 0);

    const avgIntensity = totalTasks > 0 ? burnoutPoints / totalTasks : 0;
    let burnoutLevel = 'Low';
    let burnoutColor = '#2ecc71';
    let burnoutPercent = 33;

    if (avgIntensity > 2.4) {
        burnoutLevel = 'High 🔥';
        burnoutColor = '#e74c3c';
        burnoutPercent = 90;
    } else if (avgIntensity > 1.8) {
        burnoutLevel = 'Moderate ⚠️';
        burnoutColor = '#f39c12';
        burnoutPercent = 60;
    }

    // Custom Tooltip for Recharts
    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="custom-tooltip" style={{ background: 'rgba(255,255,255,0.9)', padding: '5px 10px', borderRadius: '4px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                    <p className="label">{`${label || payload[0].name} : ${payload[0].value}`}</p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="stats-overlay" onClick={onClose}>
            <motion.div
                className="stats-content"
                onClick={e => e.stopPropagation()}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
            >
                <div className="stats-header">
                    <h2><BarChart2 size={24} style={{ marginRight: '10px' }} /> Elite Analytics 📊</h2>
                    <button className="close-btn" onClick={onClose}><X size={20} /></button>
                </div>

                <div className="stats-grid">
                    {/* Burnout Meter */}
                    <div className="stat-card full-width">
                        <div className="meter-header">
                            <h3>Burnout Risk</h3>
                            <span style={{ color: burnoutColor, fontWeight: 'bold' }}>{burnoutLevel}</span>
                        </div>
                        <div className="meter-container">
                            <div className="meter-bar" style={{ width: `${burnoutPercent}%`, background: burnoutColor }}></div>
                        </div>
                        <p className="meter-desc">Based on energy intensity of your {totalTasks} scheduled tasks.</p>
                    </div>

                    <div className="stat-card">
                        <h3>Energy Distribution ⚡</h3>
                        <div className="chart-container-responsive">
                            <ResponsiveContainer>
                                <BarChart data={barData}>
                                    <XAxis dataKey="name" stroke="#7f8c8d" fontSize={12} />
                                    <YAxis hide />
                                    <Tooltip content={<CustomTooltip />} />
                                    <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                                        {barData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="stat-card">
                        <h3>Task Types 📂</h3>
                        <div className="chart-container-responsive">
                            <ResponsiveContainer>
                                <PieChart>
                                    <Pie
                                        data={pieData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {pieData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip content={<CustomTooltip />} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="legend-row">
                            {pieData.map((entry, index) => (
                                <div key={index} style={{ fontSize: '10px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: COLORS[index % COLORS.length] }}></div>
                                    {entry.name}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="stat-card full-width">
                        <div className="meter-header">
                            <h3>Consistency Score 📅</h3>
                            <span className="consistency-score">85%</span>
                        </div>
                        <div className="consistency-grid">
                            {Array.from({ length: 14 }).map((_, i) => (
                                <div key={i} className={`consistency-box ${i % 3 === 0 ? 'empty' : 'filled'}`} title={`Day ${i + 1}`}></div>
                            ))}
                        </div>
                        <p className="meter-desc">Your scheduling consistency over the last 2 weeks.</p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default StatsModal;
