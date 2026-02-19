import React from 'react';
import { Trophy, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import './LevelBadge.css';

const LevelBadge = ({ level, xp, nextLevelXp }) => {
    const progress = Math.min((xp / nextLevelXp) * 100, 100);

    return (
        <div className="level-badge-container">
            <div className="level-info">
                <div className="level-circle">
                    <span className="level-label">LVL</span>
                    <span className="level-number">{level}</span>
                </div>
                <div className="xp-container">
                    <div className="xp-text">
                        <span><Star size={12} fill="#f1c40f" color="#f1c40f" /> Elite Rank</span>
                        <span className="xp-values">{xp} / {nextLevelXp} XP</span>
                    </div>
                    <div className="xp-bar-bg">
                        <motion.div
                            className="xp-bar-fill"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LevelBadge;
