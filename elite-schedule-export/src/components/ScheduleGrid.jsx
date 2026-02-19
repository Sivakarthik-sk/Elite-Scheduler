import React from 'react';
import './ScheduleGrid.css';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { DndContext, DragOverlay, useSensor, useSensors, PointerSensor, TouchSensor } from '@dnd-kit/core';
import { DraggableTask } from './DraggableTask';
import { DroppableCell } from './DroppableCell';

const ScheduleGrid = ({ tasks, onTaskClick, onMoveTask, onCompleteTask, onResizeTask, days, timeSlots }) => {
    const [activeId, setActiveId] = React.useState(null);
    const [activeTask, setActiveTask] = React.useState(null);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8,
            },
        }),
        useSensor(TouchSensor)
    );

    // Helper to find tasks for a specific day and time, processing durations
    const getTasksForSlot = (day, slotStart) => {
        // Find tasks that START here
        const startingTasks = tasks.filter(t => t.day === day && t.start === slotStart);

        // Find tasks that CONTINUE here (ghosts)
        const continuingTasks = tasks.filter(t => {
            const duration = t.duration || 1;
            return t.day === day &&
                t.start < slotStart &&
                (t.start + duration) > slotStart;
        });

        // Map continuing tasks to "ghost" objects for rendering
        const ghostTasks = continuingTasks.map(t => ({
            ...t,
            id: `${t.id}-ghost-${slotStart}`, // Unique ID for key
            isGhost: true,
            originalId: t.id
        }));

        return [...startingTasks, ...ghostTasks];
    };

    const handleDragStart = (event) => {
        const { active } = event;
        setActiveId(active.id);
        setActiveTask(active.data.current);
    };

    const handleDragEnd = (event) => {
        const { active, over } = event;
        setActiveId(null);
        setActiveTask(null);

        if (over && active.id !== over.id) {
            // over.id is format "Day-Time" e.g., "Monday-10h"
            // But verify format in DroppableCell
            // DroppableCell data has { day, time }

            const { day, time } = over.data.current;
            onMoveTask(active.id, day, time);
        }
    };

    return (
        <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
            <div className="schedule-grid">
                {/* Header Row */}
                <div className="grid-header-row">
                    <div className="grid-cell time-header">Time</div>
                    {days.map(day => (
                        <div key={day} className="grid-cell day-header">{day}</div>
                    ))}
                </div>

                {/* Time Rows */}
                {timeSlots.map(slot => (
                    <div key={slot.id} className="grid-row">
                        <div className="grid-cell time-column">
                            <span className="time-start">{slot.label.split(' - ')[0]}</span>
                            <span className="time-end">{slot.label.split(' - ')[1]}</span>
                        </div>
                        {days.map(day => {
                            const tasksForSlot = getTasksForSlot(day, slot.start);
                            const hasConflict = tasksForSlot.length > 1;

                            return (
                                <DroppableCell
                                    key={`${day}-${slot.id}`}
                                    id={`${day}-${slot.start}`}
                                    day={day}
                                    time={slot.start}
                                    className={`grid-cell task-cell ${hasConflict ? 'conflict-cell' : ''}`}
                                >
                                    {tasksForSlot.map(task => {
                                        if (task.isGhost) {
                                            return (
                                                <div key={task.id} className={`task-card ghost-card type-${task.type}`}>
                                                    <div className="task-title" style={{ opacity: 0.5 }}>{task.title} (cont.)</div>
                                                </div>
                                            );
                                        }

                                        return (
                                            <DraggableTask key={task.id} id={task.id} task={task}>
                                                <div
                                                    className={`task-card ${task.highlight ? 'highlight' : ''} type-${task.type} ${hasConflict ? 'conflict-card' : ''}`}
                                                    onClick={() => onTaskClick(task)}
                                                >
                                                    <div className="task-card-header">
                                                        <div className="task-title">{task.title}</div>
                                                        <div className="task-actions">
                                                            <button
                                                                className="resize-btn"
                                                                onPointerDown={(e) => { e.stopPropagation(); }}
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    const currentDur = task.duration || 1;
                                                                    const newDur = currentDur >= 3 ? 1 : currentDur + 1;
                                                                    onResizeTask(task.id, newDur);
                                                                }}
                                                                title="Toggle Duration (1h-3h)"
                                                            >
                                                                {task.duration > 1 ? `${task.duration}h` : '↔'}
                                                            </button>
                                                            <button
                                                                className="complete-task-btn"
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    onCompleteTask(task);
                                                                }}
                                                                onPointerDown={(e) => e.stopPropagation()}
                                                                title="Complete Task (+XP)"
                                                            >
                                                                <CheckCircle size={16} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                    <div className="task-detail">{task.detail}</div>
                                                    <div className="task-meta">
                                                        {task.energy === 'high' && <span title="High Energy">⚡</span>}
                                                        {task.energy === 'medium' && <span title="Medium Energy">😐</span>}
                                                        {task.energy === 'low' && <span title="Low Energy">💤</span>}
                                                    </div>
                                                    {hasConflict && (
                                                        <div className="conflict-badge" title="Conflict detected!">!</div>
                                                    )}
                                                </div>
                                            </DraggableTask>
                                        );
                                    })}</DroppableCell>
                            );
                        })}
                    </div>
                ))}
            </div>

            <DragOverlay>
                {activeTask ? (
                    <div className={`task-card type-${activeTask.type} dragging-preview`}>
                        <div className="task-card-header">
                            <div className="task-title">{activeTask.title}</div>
                        </div>
                        <div className="task-detail">{activeTask.detail}</div>
                    </div>
                ) : null}
            </DragOverlay>
        </DndContext>
    );
};

export default ScheduleGrid;
