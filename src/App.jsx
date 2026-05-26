import React, { useState } from 'react';
import Navbar from './components/Navbar';
import StatsStrip from './components/StatsStrip';
import Filters from './components/Filters';
import Board from './components/Board';
import CreateTicketModal from './components/CreateTicketModal';
import { useTickets } from './hooks/useTickets';
import './App.css';

function App() {
  const { 
    tickets, stats, loading, error, 
    filters, setFilters, addTicket, updateStatus, refresh 
  } = useTickets();
  
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="app-container">
      <Navbar onNewTicket={() => setShowModal(true)} />
      
      <main className="main-content">
        <StatsStrip stats={stats} />
        
        <div className="board-header">
          <div>
            <h1 className="text-xl font-bold" style={{ marginBottom: '0.25rem' }}>Ticket Board</h1>
            <p className="text-muted text-sm">Manage support requests and SLAs</p>
          </div>
          <Filters filters={filters} setFilters={setFilters} />
        </div>
        
        {error && (
          <div className="alert-error" style={{ marginBottom: '1rem' }}>
            {error}
            <button onClick={refresh} style={{ marginLeft: '1rem', textDecoration: 'underline', background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}>Retry</button>
          </div>
        )}
        
        {loading && !tickets.length ? (
          <div className="loading-state">Loading tickets...</div>
        ) : (
          <Board tickets={tickets} updateStatus={updateStatus} />
        )}
      </main>

      {showModal && (
        <CreateTicketModal 
          onClose={() => setShowModal(false)} 
          onAdd={addTicket} 
        />
      )}
    </div>
  );
}

export default App;
