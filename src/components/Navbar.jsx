import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Moon, Sun, Plus, KanbanSquare } from 'lucide-react';

const Navbar = ({ onNewTicket }) => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <nav className="navbar glass-panel">
      <div className="navbar-brand">
        <KanbanSquare size={28} />
        <span>DeskFlow</span>
      </div>
      <div className="navbar-actions">
        <button className="btn-icon" onClick={toggleTheme} aria-label="Toggle theme">
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <button className="btn btn-primary" onClick={onNewTicket}>
          <Plus size={18} />
          New Ticket
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
