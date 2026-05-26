import React from 'react';
import { Filter, AlertTriangle } from 'lucide-react';

const Filters = ({ filters, setFilters }) => {
  
  const handlePriorityChange = (e) => {
    setFilters(prev => ({ ...prev, priority: e.target.value }));
  };

  const handleBreachedToggle = () => {
    setFilters(prev => ({ ...prev, breached: !prev.breached }));
  };

  return (
    <div style={styles.container}>
      <div style={styles.filterGroup}>
        <Filter size={18} className="text-muted" />
        <select 
          value={filters.priority} 
          onChange={handlePriorityChange}
          style={styles.select}
        >
          <option value="">All Priorities</option>
          <option value="urgent">Urgent (1h SLA)</option>
          <option value="high">High (4h SLA)</option>
          <option value="medium">Medium (24h SLA)</option>
          <option value="low">Low (72h SLA)</option>
        </select>
      </div>

      <button 
        style={{
          ...styles.toggleBtn,
          ...(filters.breached ? styles.toggleBtnActive : {})
        }}
        onClick={handleBreachedToggle}
      >
        <AlertTriangle size={16} />
        SLA Breached Only
      </button>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
    marginBottom: '1.5rem',
  },
  filterGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    backgroundColor: 'var(--bg-card)',
    padding: '0.5rem 1rem',
    borderRadius: '0.5rem',
    border: '1px solid var(--border-color)',
  },
  select: {
    background: 'transparent',
    border: 'none',
    color: 'var(--text-main)',
    fontFamily: 'inherit',
    outline: 'none',
    fontSize: '0.875rem',
    cursor: 'pointer'
  },
  toggleBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.5rem 1rem',
    borderRadius: '0.5rem',
    border: '1px solid var(--border-color)',
    background: 'var(--bg-card)',
    color: 'var(--text-main)',
    cursor: 'pointer',
    fontFamily: 'inherit',
    fontSize: '0.875rem',
    transition: 'all 0.2s'
  },
  toggleBtnActive: {
    background: 'var(--breached-bg)',
    color: 'var(--breached-text)',
    borderColor: 'var(--breached-border)'
  }
};

export default Filters;
