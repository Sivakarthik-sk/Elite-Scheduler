import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Wand2, LogOut, Menu, X, User, Plus, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import LevelBadge from './LevelBadge';
import ModeSelector from './ModeSelector';
import './Navbar.css';

const Navbar = ({ xp, level, mode, setMode, onOpenStats, onOpenSettings, onFocus, onRebuild, onAddTask, onLogout }) => {
    const { user, logout } = useAuth();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = (date) => {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    };

    return (
        <header className="navbar">
            <div className="navbar-logo">
                <Wand2 className="logo-icon" />
                <span>ELITE SCHEDULE</span>
            </div>

            {/* Desktop Controls */}
            <div className="navbar-controls desktop-only">
                <div className="navbar-clock">
                    {formatTime(time)}
                </div>

                <div className="user-profile">
                    <User size={16} />
                    <span className="username">{user?.name}</span>
                </div>

                <LevelBadge xp={xp} level={level} nextLevelXp={level * 100} />

                <button
                    className="action-btn ai-btn"
                    onClick={onRebuild}
                    title="AI Rebuild Week"
                >
                    <Wand2 size={16} style={{ marginRight: 5 }} />
                    AI Rebuild
                </button>

                <ModeSelector currentMode={mode} onModeChange={setMode} />

                <button className="nav-link" onClick={onOpenStats}>Stats</button>
                <button className="nav-link" onClick={onOpenSettings}>Settings</button>
                <button className="nav-link" onClick={onFocus}>Focus</button>

                <button className="primary-btn-sm" onClick={onAddTask}>
                    <Plus size={16} /> New Task
                </button>

                <button className="logout-btn" onClick={onLogout} title="Logout">
                    <LogOut size={18} />
                </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button className="mobile-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        className="mobile-menu"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                    >
                        <div className="mobile-user">
                            <User size={16} /> {user?.name}
                        </div>
                        <LevelBadge xp={xp} level={level} nextLevelXp={level * 100} />

                        <div className="mobile-actions">
                            <button onClick={() => { onRebuild(); setIsMobileMenuOpen(false); }}>AI Rebuild</button>
                            <button onClick={() => { onOpenStats(); setIsMobileMenuOpen(false); }}>Stats</button>
                            <button onClick={() => { onOpenSettings(); setIsMobileMenuOpen(false); }}>Settings</button>
                            <button onClick={() => { onFocus(); setIsMobileMenuOpen(false); }}>Focus Mode</button>
                            <button className="mobile-logout" onClick={logout}>Logout</button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
