import React, { useState } from 'react';
import { Monitor, Zap, Coffee, GraduationCap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { modeConfigs } from '../config/modes';
import './ModeSelector.css';

const icons = {
    standard: Monitor,
    exam: GraduationCap,
    hackathon: Zap,
    recovery: Coffee
};

const ModeSelector = ({ currentMode, onModeChange }) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleSelect = (modeId) => {
        onModeChange(modeId);
        setIsOpen(false);
    };

    const currentConfig = modeConfigs[currentMode] || modeConfigs.standard;
    const Icon = icons[currentMode] || Monitor;

    return (
        <div className="mode-selector-container">
            <button
                className={`mode-btn mode-${currentMode}`}
                onClick={() => setIsOpen(!isOpen)}
            >
                <Icon size={18} />
                <span className="mode-label">{currentConfig.label}</span>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <>
                        <div className="mode-overlay-click" onClick={() => setIsOpen(false)} />
                        <motion.div
                            className="mode-dropdown"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                        >
                            {Object.entries(modeConfigs).map(([id, config]) => {
                                const MIcon = icons[id];
                                return (
                                    <div
                                        key={id}
                                        className={`mode-item ${currentMode === id ? 'active' : ''}`}
                                        onClick={() => handleSelect(id)}
                                    >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                            <MIcon size={16} color={config.color} />
                                            <div>
                                                <div style={{ fontWeight: 500 }}>{config.label}</div>
                                                <div style={{ fontSize: '0.75rem', color: '#7f8c8d' }}>{config.description}</div>
                                            </div>
                                        </div>
                                        {currentMode === id && <div className="active-dot" style={{ background: config.color }} />}
                                    </div>
                                );
                            })}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ModeSelector;
