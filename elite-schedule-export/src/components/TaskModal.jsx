import React, { useState, useEffect } from 'react';
import { X, Save, Trash2 } from 'lucide-react';
import './TaskModal.css';
import { motion, AnimatePresence } from 'framer-motion';

const TaskModal = ({ isOpen, onClose, onSave, onDelete, initialTask, days, timeSlots }) => {
    const [task, setTask] = useState({
        title: '',
        detail: '',
        day: days?.[0] || 'Monday',
        start: timeSlots?.[0]?.start || 9,
        duration: 1,
        type: 'work',
        highlight: false
    });

    useEffect(() => {
        if (initialTask) {
            setTask(initialTask);
        } else {
            // Reset for new task
            setTask({
                title: '',
                detail: '',
                day: days?.[0] || 'Monday',
                start: timeSlots?.[0]?.start || 9,
                duration: 1,
                type: 'work',
                highlight: false
            });
        }
    }, [initialTask, isOpen, days, timeSlots]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave({ ...task, id: initialTask ? initialTask.id : Date.now().toString() });
        onClose();
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <motion.div
                className="modal-content"
                onClick={e => e.stopPropagation()}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
            >
                <div className="modal-header">
                    <h2>{initialTask ? 'Edit Task' : 'New Task'}</h2>
                    <button className="close-btn" onClick={onClose}><X size={20} /></button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Title</label>
                        <input
                            type="text"
                            value={task.title || ''}
                            onChange={e => setTask({ ...task, title: e.target.value })}
                            placeholder="Task Name"
                            required
                            autoFocus
                        />
                    </div>

                    <div className="form-group">
                        <label>Detail</label>
                        <input
                            type="text"
                            value={task.detail || ''}
                            onChange={e => setTask({ ...task, detail: e.target.value })}
                            placeholder="Description / Context"
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Day</label>
                            <select value={task.day} onChange={e => setTask({ ...task, day: e.target.value })}>
                                {days.map(d => <option key={d} value={d}>{d}</option>)}
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Time</label>
                            <select
                                value={task.start}
                                onChange={e => setTask({ ...task, start: parseInt(e.target.value) })}
                            >
                                {timeSlots.map(t => (
                                    <option key={t.id} value={t.start}>{t.label}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Type</label>
                            <select value={task.type} onChange={e => setTask({ ...task, type: e.target.value })}>
                                <option value="language">Language</option>
                                <option value="code">Code</option>
                                <option value="project">Project</option>
                                <option value="learning">Learning</option>
                                <option value="health">Health</option>
                                <option value="writing">Writing</option>
                                <option value="career">Career</option>
                                <option value="planning">Planning</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Energy Required</label>
                            <select value={task.energy || 'medium'} onChange={e => setTask({ ...task, energy: e.target.value })}>
                                <option value="high">High ⚡</option>
                                <option value="medium">Medium 😐</option>
                                <option value="low">Low 💤</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group checkbox-group">
                            <label>
                                <input
                                    type="checkbox"
                                    checked={task.highlight}
                                    onChange={e => setTask({ ...task, highlight: e.target.checked })}
                                />
                                Highlight
                            </label>
                        </div>
                    </div>

                    <div className="modal-actions">
                        {initialTask && (
                            <button type="button" className="delete-btn" onClick={() => { onDelete(task.id); onClose(); }}>
                                <Trash2 size={18} /> Delete
                            </button>
                        )}
                        <div className="right-actions">
                            <button type="button" className="cancel-btn" onClick={onClose}>Cancel</button>
                            <button type="submit" className="save-btn">
                                <Save size={18} /> Save Task
                            </button>
                        </div>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default TaskModal;
