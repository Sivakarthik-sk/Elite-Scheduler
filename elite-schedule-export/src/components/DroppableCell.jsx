import React from 'react';
import { useDroppable } from '@dnd-kit/core';

export function DroppableCell(props) {
    const { isOver, setNodeRef } = useDroppable({
        id: props.id,
        data: { day: props.day, time: props.time },
    });

    const style = {
        backgroundColor: isOver ? 'rgba(74, 144, 226, 0.2)' : undefined,
        border: isOver ? '2px dashed #4a90e2' : undefined,
        minHeight: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        padding: '4px',
        borderRadius: '8px',
        transition: 'all 0.2s ease',
        overflowY: 'auto',
        maxHeight: '100%', // Ensure it doesn't overflow parent
    };

    return (
        <div ref={setNodeRef} style={style} className={props.className}>
            {props.children}
        </div>
    );
}
