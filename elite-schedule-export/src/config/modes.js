export const modeConfigs = {
    standard: {
        label: 'Standard',
        timerDuration: 25 * 60, // 25 mins
        strict: false,
        description: "Standard Pomodoro (25/5). Balanced productivity.",
        color: '#fdbb2d'
    },
    exam: {
        label: 'Exam Mode',
        timerDuration: 50 * 60, // 50 mins
        strict: true,
        description: "Intense study blocks (50/10). No distractions.",
        color: '#e74c3c'
    },
    hackathon: {
        label: 'Hackathon',
        timerDuration: 90 * 60, // 90 mins
        strict: true,
        description: "Deep work marathon (90/15). Maximum focus.",
        color: '#9b59b6'
    },
    recovery: {
        label: 'Recovery',
        timerDuration: 15 * 60, // 15 mins
        strict: false,
        description: "Light tasks and rest. Recharge your energy.",
        color: '#2ecc71'
    }
};
