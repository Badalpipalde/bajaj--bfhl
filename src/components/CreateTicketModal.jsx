import React, { useState } from 'react';
import { X } from 'lucide-react';

const CreateTicketModal = ({ onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    subject: '',
    description: '',
    customerEmail: '',
    priority: 'low'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    const res = await onAdd(formData);
    
    if (res.success) {
      onClose();
    } else {
      setError(res.error);
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-panel" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Create New Ticket</h2>
          <button type="button" className="btn-icon" onClick={onClose}><X size={20} /></button>
        </div>
        
        {error && <div className="alert-error">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Subject *</label>
            <input 
              type="text" 
              name="subject" 
              required 
              value={formData.subject} 
              onChange={handleChange} 
              placeholder="Brief summary of the issue"
            />
          </div>
          
          <div className="form-group">
            <label>Customer Email *</label>
            <input 
              type="email" 
              name="customerEmail" 
              required 
              value={formData.customerEmail} 
              onChange={handleChange} 
              placeholder="customer@example.com"
            />
          </div>
          
          <div className="form-group">
            <label>Priority</label>
            <select 
              name="priority" 
              value={formData.priority} 
              onChange={handleChange}
            >
              <option value="low">Low (72h SLA)</option>
              <option value="medium">Medium (24h SLA)</option>
              <option value="high">High (4h SLA)</option>
              <option value="urgent">Urgent (1h SLA)</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Description *</label>
            <textarea 
              name="description" 
              required 
              rows={4}
              value={formData.description} 
              onChange={handleChange} 
              placeholder="Provide details about the issue..."
            />
          </div>
          
          <div className="modal-footer">
            <button type="button" className="btn" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Creating...' : 'Create Ticket'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTicketModal;
