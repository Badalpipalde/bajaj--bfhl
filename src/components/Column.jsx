import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import TicketCard from './TicketCard';

const Column = ({ status, title, tickets, updateStatus }) => {
  const { isOver, setNodeRef } = useDroppable({
    id: status,
    data: { status }
  });

  return (
    <div className={`column ${isOver ? 'column-over' : ''}`}>
      <div className="column-header">
        <h3 className="column-title">{title}</h3>
        <span className="column-count">{tickets.length}</span>
      </div>
      
      <div ref={setNodeRef} className="column-content">
        {tickets.map(ticket => (
          <TicketCard 
            key={ticket._id} 
            ticket={ticket} 
            updateStatus={updateStatus} 
          />
        ))}
      </div>
    </div>
  );
};

export default Column;
