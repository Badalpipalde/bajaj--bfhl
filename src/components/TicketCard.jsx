import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { Clock, AlertCircle, ArrowLeft, ArrowRight } from 'lucide-react';

const formatAge = (minutes) => {
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}h ${m}m`;
};

const STATUS_ORDER = ['open', 'in_progress', 'resolved', 'closed'];

const TicketCard = ({ ticket, updateStatus }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: ticket._id,
    data: { ticket }
  });

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.5 : 1,
  };

  const currentIndex = STATUS_ORDER.indexOf(ticket.status);
  const canMoveBack = currentIndex > 0;
  const canMoveForward = currentIndex < STATUS_ORDER.length - 1;

  const handleMove = (e, direction) => {
    e.stopPropagation(); // prevent drag trigger
    const newStatus = STATUS_ORDER[currentIndex + direction];
    updateStatus(ticket._id, newStatus);
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      className={`ticket-card ${ticket.slaBreached ? 'breached-card' : ''}`}
      {...attributes} 
      {...listeners}
    >
      <div className="ticket-header">
        <div className="ticket-badges">
          <span className={`badge priority-${ticket.priority}`}>
            {ticket.priority.toUpperCase()}
          </span>
          {ticket.slaBreached && (
            <span className="badge breached-badge" title="SLA Breached">
              <AlertCircle size={12} /> SLA
            </span>
          )}
        </div>
      </div>
      
      <h4 className="ticket-subject">{ticket.subject}</h4>
      
      <div className="ticket-footer">
        <div className="ticket-age text-muted text-sm">
          <Clock size={14} />
          <span>{formatAge(ticket.ageMinutes)}</span>
        </div>
        
        <div className="ticket-actions" onPointerDown={e => e.stopPropagation()}>
          {canMoveBack && (
            <button 
              className="action-btn" 
              onClick={(e) => handleMove(e, -1)}
              title={`Move backward`}
            >
              <ArrowLeft size={14} />
            </button>
          )}
          {canMoveForward && (
            <button 
              className="action-btn" 
              onClick={(e) => handleMove(e, 1)}
              title={`Move forward`}
            >
              <ArrowRight size={14} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TicketCard;
