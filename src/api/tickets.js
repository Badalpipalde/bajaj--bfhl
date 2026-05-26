import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/tickets';

export const fetchTickets = async (filters) => {
  const params = new URLSearchParams();
  if (filters?.status) params.append('status', filters.status);
  if (filters?.priority) params.append('priority', filters.priority);
  if (filters?.breached) params.append('breached', filters.breached);

  const { data } = await axios.get(`${API_URL}?${params.toString()}`);
  return data;
};

export const fetchStats = async () => {
  const { data } = await axios.get(`${API_URL}/stats`);
  return data;
};

export const createTicket = async (ticketData) => {
  const { data } = await axios.post(API_URL, ticketData);
  return data;
};

export const updateTicketStatus = async (id, status) => {
  const { data } = await axios.patch(`${API_URL}/${id}`, { status });
  return data;
};

export const deleteTicket = async (id) => {
  const { data } = await axios.delete(`${API_URL}/${id}`);
  return data;
};
