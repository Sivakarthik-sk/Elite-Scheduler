export const rebalanceSchedule = (tasks, settings, mode = 'standard') => {
    const { startHour, endHour, weekStart } = settings;
    const days = weekStart === 'Monday'
        ? ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
        : ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

    // Mode-specific configurations
    let blockDuration = 1; // Default 1 hour
    let breakFrequency = 0; // No forced breaks by default

    if (mode === 'exam') {
        // Exam: Pack high energy tasks, less gaps
    } else if (mode === 'hackathon') {
        blockDuration = 2; // Longer blocks for deep work
    } else if (mode === 'recovery') {
        breakFrequency = 2; // Break every 2 tasks
    }

    // 1. Sort tasks by priority/energy
    const sortedTasks = [...tasks].sort((a, b) => {
        const energyScore = { high: 3, medium: 2, low: 1 };
        // In Exam mode, strict high energy priority
        if (mode === 'exam') {
            return (energyScore[b.energy] || 1) - (energyScore[a.energy] || 1);
        }
        return (energyScore[b.energy] || 1) - (energyScore[a.energy] || 1);
    });

    const newSchedule = [];
    const slotsPerDay = endHour - startHour;

    // Track occupied slots: occupied[dayIndex][hourIndex]
    const occupied = Array(days.length).fill(0).map(() => Array(slotsPerDay).fill(false));

    // Recovery Mode: Pre-fill breaks
    if (mode === 'recovery') {
        // Insert a 'Break' every 3 hours roughly
        for (let d = 0; d < days.length; d++) {
            for (let h = 2; h < slotsPerDay; h += 3) {
                if (h + 1 <= slotsPerDay) {
                    // 50% chance to take a break slot
                    if (Math.random() > 0.5) {
                        occupied[d][h] = true; // Mark as occupied effectively (or adds a break task)
                        newSchedule.push({
                            id: `break-${d}-${h}`,
                            title: "Recovery Break 🌿",
                            detail: "Rest and recharge.",
                            day: days[d],
                            start: startHour + h,
                            duration: 1,
                            type: 'health',
                            energy: 'low'
                        });
                    }
                }
            }
        }
    }

    sortedTasks.forEach(task => {
        let placed = false;
        // Adjust duration based on mode (e.g. Hackathon = longer blocks if possible)
        let effectiveDuration = task.duration || 1;
        if (mode === 'hackathon' && task.type === 'work') {
            effectiveDuration = Math.max(effectiveDuration, 1);
        }

        // Attempt to find a slot
        for (let d = 0; d < days.length; d++) {
            if (placed) break;

            // For high energy, try morning slots first
            let hStart = 0;
            if (task.energy === 'low' && mode !== 'hackathon') hStart = Math.floor(slotsPerDay / 2);

            for (let h = hStart; h < slotsPerDay; h++) {
                if (placed) break;

                // Check fit
                let fits = true;
                if (h + effectiveDuration > slotsPerDay) {
                    fits = false;
                } else {
                    for (let i = 0; i < effectiveDuration; i++) {
                        if (occupied[d][h + i]) fits = false;
                    }
                }

                if (fits) {
                    const actualHour = startHour + h;
                    newSchedule.push({
                        ...task,
                        day: days[d],
                        start: actualHour,
                        duration: effectiveDuration
                    });

                    for (let i = 0; i < effectiveDuration; i++) {
                        occupied[d][h + i] = true;
                    }
                    placed = true;
                }
            }
        }

        // Fallback: If not placed, try ANY slot from beginning
        if (!placed) {
            for (let d = 0; d < days.length; d++) {
                if (placed) break;
                for (let h = 0; h < slotsPerDay; h++) {
                    if (placed) break;
                    let fits = true;
                    if (h + effectiveDuration > slotsPerDay) {
                        fits = false;
                    } else {
                        for (let i = 0; i < effectiveDuration; i++) {
                            if (occupied[d][h + i]) fits = false;
                        }
                    }

                    if (fits) {
                        newSchedule.push({
                            ...task,
                            day: days[d],
                            start: startHour + h,
                            duration: effectiveDuration
                        });
                        for (let i = 0; i < effectiveDuration; i++) {
                            occupied[d][h + i] = true;
                        }
                        placed = true;
                    }
                }
            }
        }

        // Final fallback: Overflow (stack at end of week)
        if (!placed) {
            newSchedule.push({
                ...task,
                day: days[days.length - 1],
                start: endHour - 1
            });
        }
    });

    return newSchedule;
};
