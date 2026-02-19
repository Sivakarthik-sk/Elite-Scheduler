import React, { useState, useEffect, useMemo } from 'react'
import { Plus, Zap, Settings as SettingsIcon, BarChart2, Wand2, LogOut } from 'lucide-react'
import confetti from 'canvas-confetti';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

// Components
import ScheduleGrid from '../components/ScheduleGrid'
import TaskModal from '../components/TaskModal'
import FocusMode from '../components/FocusMode'
import SettingsModal from '../components/SettingsModal'
import StatsModal from '../components/StatsModal'
import ModeSelector from '../components/ModeSelector'
import LevelBadge from '../components/LevelBadge'
import InstallPrompt from '../components/InstallPrompt'
import EliteBot from '../components/EliteBot'
import ErrorBoundary from '../components/ErrorBoundary'
import Navbar from '../components/Navbar'

// Utils
import { initialTasks, days as defaultDays } from '../data'
import { rebalanceSchedule } from '../utils/aiScheduler'
import { modeConfigs } from '../config/modes'

// Styles
import '../App.css'

function Dashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [tasks, setTasks] = useState(() => {
        try {
            const saved = localStorage.getItem('elite-schedule-tasks');
            return saved ? JSON.parse(saved) : initialTasks;
        } catch (e) {
            console.error("Failed to parse tasks from local storage", e);
            return initialTasks;
        }
    });

    const [settings, setSettings] = useState(() => {
        try {
            const saved = localStorage.getItem('elite-schedule-settings');
            return saved ? JSON.parse(saved) : { startHour: 18, endHour: 22, weekStart: 'Monday' };
        } catch (e) {
            console.error("Failed to parse settings", e);
            return { startHour: 18, endHour: 22, weekStart: 'Monday' };
        }
    });

    const [mode, setMode] = useState(() => {
        return localStorage.getItem('elite-schedule-mode') || 'standard';
    });

    // Gamification State
    const [xp, setXp] = useState(() => {
        const val = localStorage.getItem('elite-schedule-xp');
        return val ? parseInt(val, 10) : 0;
    });
    const [level, setLevel] = useState(() => {
        const val = localStorage.getItem('elite-schedule-level');
        return val ? parseInt(val, 10) : 1;
    });

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [isStatsOpen, setIsStatsOpen] = useState(false);
    const [currentTask, setCurrentTask] = useState(null);
    const [isFocusModeOpen, setIsFocusModeOpen] = useState(false);
    const [activeTask, setActiveTask] = useState(null);
    const [isRebuilding, setIsRebuilding] = useState(false);

    useEffect(() => {
        localStorage.setItem('elite-schedule-tasks', JSON.stringify(tasks));
    }, [tasks]);

    useEffect(() => {
        localStorage.setItem('elite-schedule-settings', JSON.stringify(settings));
    }, [settings]);

    useEffect(() => {
        localStorage.setItem('elite-schedule-mode', mode);
        // Apply theme changes based on mode
        document.body.className = `theme-${mode}`;
    }, [mode]);

    useEffect(() => {
        localStorage.setItem('elite-schedule-xp', xp.toString());
        localStorage.setItem('elite-schedule-level', level.toString());
    }, [xp, level]);

    // Dynamic Time Slots Generation
    const timeSlots = useMemo(() => {
        const slots = [];
        for (let i = settings.startHour; i < settings.endHour; i++) {
            slots.push({
                id: `${i}h`,
                label: `${i.toString().padStart(2, '0')}:00 - ${(i + 1).toString().padStart(2, '0')}:00`,
                start: i
            });
        }
        return slots;
    }, [settings.startHour, settings.endHour]);

    // Dynamic Days Generation
    const days = useMemo(() => {
        if (settings.weekStart === 'Monday') return defaultDays;
        return ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    }, [settings.weekStart]);


    const handleAddTask = () => {
        setCurrentTask(null);
        setIsModalOpen(true);
    };

    const handleEditTask = (task) => {
        setCurrentTask(task);
        setIsModalOpen(true);
    };

    const handleSaveTask = (task) => {
        setTasks(prev => {
            const index = prev.findIndex(t => t.id === task.id);
            if (index >= 0) {
                const newTasks = [...prev];
                newTasks[index] = task;
                return newTasks;
            } else {
                return [...prev, task];
            }
        });
    };

    const handleDeleteTask = (taskId) => {
        setTasks(prev => prev.filter(t => t.id !== taskId));
    };

    const handleMoveTask = (taskId, newDay, newStart) => {
        setTasks(prev => prev.map(t => {
            if (t.id === taskId) {
                return { ...t, day: newDay, start: newStart };
            }
            return t;
        }));
    };

    const handleResizeTask = (taskId, newDuration) => {
        setTasks(prev => prev.map(t => {
            if (t.id === taskId) {
                return { ...t, duration: newDuration };
            }
            return t;
        }));
    };

    const handleCompleteTask = (task) => {
        let xpGain = 10;
        if (task.energy === 'high') xpGain = 50;
        if (task.energy === 'medium') xpGain = 20;

        const newXp = xp + xpGain;
        setXp(newXp);

        // Level up logic (Simple: every 100 XP)
        const newLevel = Math.floor(newXp / 100) + 1;
        if (newLevel > level) {
            setLevel(newLevel);
            confetti({
                particleCount: 150,
                spread: 80,
                origin: { y: 0.6 },
                colors: ['#f1c40f', '#e67e22', '#e74c3c', '#ecf0f1', '#3498db'],
                ticks: 200 // Lasts longer
            });
        }
    };

    const getCurrentTask = () => {
        const now = new Date();
        const dayName = now.toLocaleDateString('en-US', { weekday: 'long' }); // e.g., "Monday"
        const currentHour = now.getHours();

        // Check if current day is in our days list (sanity check)
        if (!days.includes(dayName)) return null;

        return tasks.find(t => t.day === dayName && t.start === currentHour);
    };

    const openFocusMode = () => {
        setActiveTask(getCurrentTask());
        setIsFocusModeOpen(true);
    };

    const handleRebuildWeek = () => {
        if (tasks.length === 0) return;

        if (window.confirm("🤖 AI Optimization: This will mostly likely shuffle your schedule to optimize for energy levels. Proceed?")) {
            setIsRebuilding(true);
            setTimeout(() => {
                const optimizedTasks = rebalanceSchedule(tasks, settings, mode);
                setTasks(optimizedTasks);
                setIsRebuilding(false);
                // Notification
                const audio = new Audio("https://actions.google.com/sounds/v1/science_fiction/scifi_laser.ogg");
                audio.volume = 0.2;
                audio.play().catch(() => { });
            }, 1500); // Fake processing time
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    }

    return (
        <div className={`app-container mode-${mode}`}>
            {isRebuilding && (
                <div style={{
                    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', zIndex: 9999,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', color: '#3498db'
                }}>
                    <Wand2 size={64} className="animate-spin" />
                    <h2 style={{ marginTop: 20, fontFamily: 'Space Grotesk' }}>ELITE AI OPTIMIZING...</h2>
                </div>
            )}

            <Navbar
                xp={xp}
                level={level}
                mode={mode}
                setMode={setMode}
                onOpenStats={() => setIsStatsOpen(true)}
                onOpenSettings={() => setIsSettingsOpen(true)}
                onFocus={openFocusMode}
                onRebuild={handleRebuildWeek}
                onAddTask={handleAddTask}
                onLogout={handleLogout}
                user={user}
            />

            <main className="schedule-container">
                <ErrorBoundary>
                    <ScheduleGrid
                        tasks={tasks}
                        timeSlots={timeSlots}
                        days={days}
                        onTaskClick={handleEditTask}
                        onMoveTask={handleMoveTask}
                        onCompleteTask={handleCompleteTask}
                        onResizeTask={handleResizeTask}
                    />
                </ErrorBoundary>
            </main>

            <TaskModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSaveTask}
                onDelete={handleDeleteTask}
                initialTask={currentTask}
                days={days}
                timeSlots={timeSlots}
            />

            <FocusMode
                isOpen={isFocusModeOpen}
                onClose={() => setIsFocusModeOpen(false)}
                currentTask={activeTask}
                config={modeConfigs[mode] || modeConfigs.standard}
            />

            <SettingsModal
                isOpen={isSettingsOpen}
                onClose={() => setIsSettingsOpen(false)}
                settings={settings}
                onSave={setSettings}
            />

            <StatsModal
                isOpen={isStatsOpen}
                onClose={() => setIsStatsOpen(false)}
                tasks={tasks}
            />

            <EliteBot tasks={tasks} xp={xp} level={level} />
            <InstallPrompt />
        </div>
    )
}

export default Dashboard
