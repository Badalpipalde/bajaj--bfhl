import { useState, useEffect, useCallback } from 'react';
import * as api from '../api/tickets';

export const useTickets = () => {
  const [tickets, setTickets] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({ priority: '', breached: false });

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [ticketsData, statsData] = await Promise.all([
        api.fetchTickets(filters),
        api.fetchStats()
      ]);
      setTickets(ticketsData);
      setStats(statsData);
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Failed to load data');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const addTicket = async (ticketData) => {
    try {
      await api.createTicket(ticketData);
      await loadData();
      return { success: true };
    } catch (err) {
      return { 
        success: false, 
        error: err.response?.data?.error || err.message || 'Failed to create ticket'
      };
    }
  };

  const updateStatus = async (id, status) => {
    // Optimistic update
    const prevTickets = [...tickets];
    
    // Validate locally to avoid bounce if possible
    const STATUS_ORDER = ['open', 'in_progress', 'resolved', 'closed'];
    const ticket = tickets.find(t => t._id === id);
    if (!ticket) return { success: false };
    
    const currentIndex = STATUS_ORDER.indexOf(ticket.status);
    const newIndex = STATUS_ORDER.indexOf(status);
    
    // Only allow 1 step forward or backward
    if (Math.abs(currentIndex - newIndex) !== 1) {
      return { success: false, error: 'Invalid transition' };
    }

    // Apply optimistic
    setTickets(tickets.map(t => 
      t._id === id ? { ...t, status } : t
    ));

    try {
      await api.updateTicketStatus(id, status);
      await loadData(); // Reload to get fresh stats & derived fields
      return { success: true };
    } catch (err) {
      // Revert on failure
      setTickets(prevTickets);
      return { 
        success: false, 
        error: err.response?.data?.error || err.message || 'Failed to update ticket'
      };
    }
  };

  return {
    tickets,
    stats,
    loading,
    error,
    filters,
    setFilters,
    addTicket,
    updateStatus,
    refresh: loadData
  };
};
