import React, { useState, useEffect, useRef } from 'react';
import { X, Play, Pause, RotateCcw, CheckCircle, Music, Minimize2, Maximize2, History } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './FocusMode.css';

const FocusMode = ({ isOpen, onClose, currentTask, config }) => {
    // Default config if somehow missing
    const timerDuration = config?.timerDuration || 25 * 60;
    const isStrict = config?.strict || false;

    const [timeLeft, setTimeLeft] = useState(timerDuration);
    const [isActive, setIsActive] = useState(false);
    const [isMusicPlaying, setIsMusicPlaying] = useState(false);
    const [isMiniMode, setIsMiniMode] = useState(false);
    const [showHistory, setShowHistory] = useState(false);
    const [history, setHistory] = useState([]);

    const audioRef = useRef(new Audio("https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112778.mp3"));

    useEffect(() => {
        // Load history
        const savedHistory = localStorage.getItem('elite-focus-history');
        if (savedHistory) {
            setHistory(JSON.parse(savedHistory));
        }
    }, []);

    useEffect(() => {
        // Reset timer when config changes or modal opens
        if (isOpen && !isActive) {
            setTimeLeft(timerDuration);
        }
    }, [isOpen, config, timerDuration, isActive]);

    useEffect(() => {
        let interval = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft(timeLeft - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            handleCompleteSession();
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft]);

    useEffect(() => {
        // Music toggle
        if (isMusicPlaying) {
            audioRef.current.loop = true;
            audioRef.current.play().catch(e => console.error("Audio play failed", e));
        } else {
            audioRef.current.pause();
        }
        return () => {
            audioRef.current.pause();
        };
    }, [isMusicPlaying]);

    const handleCompleteSession = () => {
        setIsActive(false);
        setIsMusicPlaying(false);

        // Save to history
        const newEntry = {
            id: Date.now(),
            date: new Date().toISOString(),
            taskTitle: currentTask?.title || "Free Focus",
            duration: timerDuration,
            mode: config?.label || "Standard"
        };

        const newHistory = [newEntry, ...history].slice(0, 50); // Keep last 50
        setHistory(newHistory);
        localStorage.setItem('elite-focus-history', JSON.stringify(newHistory));

        // Play notification sound
        new Audio("https://actions.google.com/sounds/v1/alarms/beep_short.ogg").play();
        alert("Session Complete! Great work.");
    };

    const toggleTimer = () => setIsActive(!isActive);
    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft(timerDuration);
    };

    const toggleMiniMode = () => {
        if (window.electron && window.electron.setMiniMode) {
            const newMiniState = !isMiniMode;
            setIsMiniMode(newMiniState);
            window.electron.setMiniMode(newMiniState);
        } else {
            alert("Mini Mode is only available in the desktop app.");
        }
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    if (!isOpen) return null;

    // Mini Mode UI
    if (isMiniMode) {
        return (
            <div className="mini-mode-container">
                <div className="mini-timer">{formatTime(timeLeft)}</div>
                <div className="mini-controls">
                    <button onClick={toggleTimer}>{isActive ? <Pause size={12} /> : <Play size={12} />}</button>
                    <button onClick={toggleMiniMode}><Maximize2 size={12} /></button>
                </div>
            </div>
        );
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="focus-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    <div className="focus-top-bar">
                        <div className="focus-config-badge" style={{ borderColor: config?.color, color: config?.color }}>
                            {config?.label}
                        </div>
                        <div className="focus-top-controls">
                            <button className="icon-btn-ghost" onClick={() => setShowHistory(!showHistory)} title="History">
                                <History size={20} />
                            </button>
                            <button className="icon-btn-ghost" onClick={toggleMiniMode} title="Mini Mode">
                                <Minimize2 size={20} />
                            </button>
                            <button className="close-focus-btn" onClick={onClose}>
                                <X size={24} /> Exit
                            </button>
                        </div>
                    </div>

                    <div className="focus-container">
                        <motion.div
                            className="focus-content"
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                        >
                            {showHistory ? (
                                <div className="history-view">
                                    <h3>Session History</h3>
                                    <div className="history-list">
                                        {history.length === 0 ? <p>No sessions yet.</p> : history.map(h => (
                                            <div key={h.id} className="history-item">
                                                <span>{new Date(h.date).toLocaleDateString()}</span>
                                                <strong>{h.taskTitle}</strong>
                                                <span>{Math.floor(h.duration / 60)}m</span>
                                            </div>
                                        ))}
                                    </div>
                                    <button className="text-btn" onClick={() => setShowHistory(false)}>Back to Timer</button>
                                </div>
                            ) : (
                                <>
                                    <div className="current-task-display">
                                        {currentTask ? (
                                            <>
                                                <span className="task-label">Currently working on:</span>
                                                <h1 className="focus-task-title">{currentTask.title}</h1>
                                                <p className="focus-task-detail">{currentTask.detail}</p>
                                            </>
                                        ) : (
                                            <h1 className="focus-task-title">Free Flow Focus</h1>
                                        )}
                                    </div>

                                    <div className="timer-display-main">
                                        <div className="time-text-large">{formatTime(timeLeft)}</div>
                                    </div>

                                    <div className="timer-controls">
                                        <button className="control-btn main-btn" onClick={toggleTimer}>
                                            {isActive ? <Pause size={24} /> : <Play size={24} />}
                                            {isActive ? "Pause" : "Start"}
                                        </button>
                                        <button className="control-btn" onClick={resetTimer}>
                                            <RotateCcw size={20} /> Reset
                                        </button>
                                        <button
                                            className={`control-btn ${isMusicPlaying ? 'active-music' : ''}`}
                                            onClick={() => setIsMusicPlaying(!isMusicPlaying)}
                                        >
                                            <Music size={20} /> {isMusicPlaying ? 'Stop Music' : 'Focus Music'}
                                        </button>
                                    </div>
                                </>
                            )}
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default FocusMode;
