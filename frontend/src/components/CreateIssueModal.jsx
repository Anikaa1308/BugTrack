import { useState, useEffect } from 'react';
import './CreateIssueModal.css';

/**
 * IssueModal - Unified modal for creating and editing issues
 * 
 * Props:
 *   - onClose: callback to close the modal
 *   - onIssueSaved: callback when issue is created/updated
 *   - issue: issue object to edit (if editing), undefined for create
 *   - isEditing: boolean, true when editing an existing issue
 */
export function CreateIssueModal({ onClose, onIssueSaved, issue, isEditing = false }) {
  const [form, setForm] = useState({
    title: '',
    description: '',
    priority: 'Medium',
    category: 'Bug',
    status: 'Open',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Pre-fill form when editing
  useEffect(() => {
    if (issue) {
      setForm({
        title: issue.title || '',
        description: issue.description || '',
        priority: issue.priority || 'Medium',
        category: issue.category || 'Bug',
        status: issue.status || 'Open',
      });
    } else {
      // Reset to defaults for create
      setForm({
        title: '',
        description: '',
        priority: 'Medium',
        category: 'Bug',
        status: 'Open',
      });
    }
    setError('');
  }, [issue, isEditing]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const url = isEditing ? `/api/issues/${issue._id || issue.id}` : '/api/issues';
      const method = isEditing ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `Could not ${isEditing ? 'update' : 'create'} issue`);
      }

      onIssueSaved(data.issue || data, isEditing);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="issue-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{isEditing ? 'Edit Issue' : 'Create Issue'}</h2>
          <button type="button" onClick={onClose} aria-label="Close">×</button>
        </div>

        <form onSubmit={handleSubmit}>
          <label>Title</label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Enter issue title"
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe the issue"
            required
          />

          <label>Priority</label>
          <select name="priority" value={form.priority} onChange={handleChange}>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <label>Category</label>
          <select name="category" value={form.category} onChange={handleChange}>
            <option>Bug</option>
            <option>Feature</option>
            <option>Improvement</option>
          </select>

          <label>Status</label>
          <select name="status" value={form.status} onChange={handleChange}>
            <option>Open</option>
            <option>In Progress</option>
            <option>Resolved</option>
          </select>

          {error && <p className="form-error">{error}</p>}

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving...' : (isEditing ? 'Save Changes' : 'Create Issue')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}