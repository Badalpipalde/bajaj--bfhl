import React from 'react';
import { AlertCircle } from 'lucide-react';

const StatsStrip = ({ stats }) => {
  if (!stats) return null;

  return (
    <div className="stats-strip" style={styles.container}>
      <div style={styles.statGroup}>
        <div style={styles.statItem}>
          <span className="text-muted text-sm">Open</span>
          <span className="font-bold">{stats.statusCounts.open}</span>
        </div>
        <div style={styles.statItem}>
          <span className="text-muted text-sm">In Progress</span>
          <span className="font-bold">{stats.statusCounts.in_progress}</span>
        </div>
        <div style={styles.statItem}>
          <span className="text-muted text-sm">Resolved</span>
          <span className="font-bold">{stats.statusCounts.resolved}</span>
        </div>
        <div style={styles.statItem}>
          <span className="text-muted text-sm">Closed</span>
          <span className="font-bold">{stats.statusCounts.closed}</span>
        </div>
      </div>
      
      {stats.openSlaBreachedCount > 0 && (
        <div style={styles.breachAlert}>
          <AlertCircle size={16} />
          <span className="text-sm font-medium">
            {stats.openSlaBreachedCount} open ticket{stats.openSlaBreachedCount !== 1 ? 's' : ''} breaching SLA
          </span>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.75rem 1rem',
    backgroundColor: 'var(--bg-card)',
    borderRadius: '0.5rem',
    border: '1px solid var(--border-color)',
    marginBottom: '1rem',
    boxShadow: 'var(--shadow-sm)'
  },
  statGroup: {
    display: 'flex',
    gap: '1.5rem',
  },
  statItem: {
    display: 'flex',
    gap: '0.5rem',
    alignItems: 'center',
  },
  breachAlert: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: 'var(--breached-text)',
    backgroundColor: 'var(--breached-bg)',
    padding: '0.25rem 0.75rem',
    borderRadius: '9999px',
    border: '1px solid var(--breached-border)',
  }
};

export default StatsStrip;
