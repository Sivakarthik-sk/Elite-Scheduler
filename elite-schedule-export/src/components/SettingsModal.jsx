import React, { useState } from 'react';
import { X, Save, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './SettingsModal.css';

const SettingsModal = ({ isOpen, onClose, settings, onSave }) => {
    const [localSettings, setLocalSettings] = useState(settings);

    React.useEffect(() => {
        setLocalSettings(settings);
    }, [settings, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(localSettings);
        onClose();
    };

    return (
        <div className="settings-overlay" onClick={onClose}>
            <motion.div
                className="settings-content"
                onClick={e => e.stopPropagation()}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
            >
                <div className="settings-header">
                    <h2>Schedule Settings</h2>
                    <button className="close-btn" onClick={onClose}><X size={20} /></button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Start Hour (24h)</label>
                        <input
                            type="number"
                            min="0"
                            max="23"
                            value={localSettings.startHour}
                            onChange={e => setLocalSettings({ ...localSettings, startHour: parseInt(e.target.value) })}
                        />
                    </div>

                    <div className="form-group">
                        <label>End Hour (24h)</label>
                        <input
                            type="number"
                            min={localSettings.startHour + 1}
                            max="24"
                            value={localSettings.endHour}
                            onChange={e => setLocalSettings({ ...localSettings, endHour: parseInt(e.target.value) })}
                        />
                    </div>

                    <div className="form-group">
                        <label>Week Start Day</label>
                        <select
                            value={localSettings.weekStart}
                            onChange={e => setLocalSettings({ ...localSettings, weekStart: e.target.value })}
                        >
                            <option value="Monday">Monday</option>
                            <option value="Sunday">Sunday</option>
                        </select>
                    </div>

                    <div className="settings-actions">
                        <button type="submit" className="save-btn">
                            <Save size={18} /> Save Settings
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default SettingsModal;
