import React from 'react';
import { DndContext, closestCenter } from '@dnd-kit/core';
import Column from './Column';

const COLUMNS = [
  { id: 'open', title: 'Open' },
  { id: 'in_progress', title: 'In Progress' },
  { id: 'resolved', title: 'Resolved' },
  { id: 'closed', title: 'Closed' }
];
const STATUS_ORDER = ['open', 'in_progress', 'resolved', 'closed'];

const Board = ({ tickets, updateStatus }) => {
  
  const handleDragEnd = (event) => {
    const { active, over } = event;
    
    if (!over) return; // Dropped outside a valid droppable
    
    const ticketId = active.id;
    const currentStatus = active.data.current?.ticket?.status;
    const newStatus = over.id;
    
    if (currentStatus === newStatus) return; // No change
    
    // Check if transition is valid (one step forward or backward)
    const currentIndex = STATUS_ORDER.indexOf(currentStatus);
    const newIndex = STATUS_ORDER.indexOf(newStatus);
    
    if (Math.abs(currentIndex - newIndex) === 1) {
      updateStatus(ticketId, newStatus);
    } else {
      // Invalid transition: UI will naturally snap back because we don't update state
      console.warn('Invalid status transition');
    }
  };

  return (
    <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <div className="board">
        {COLUMNS.map(col => {
          const colTickets = tickets.filter(t => t.status === col.id);
          return (
            <Column 
              key={col.id}
              status={col.id}
              title={col.title}
              tickets={colTickets}
              updateStatus={updateStatus}
            />
          );
        })}
      </div>
    </DndContext>
  );
};

export default Board;
