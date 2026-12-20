
import { useState } from 'react';
import './IssueDetailsModal.css';

const timeAgo = (date) => {
  if (!date) return 'Not available';

  const timestamp = new Date(date).getTime();
  if (Number.isNaN(timestamp)) return 'Not available';

  const seconds = Math.max(0, Math.floor((Date.now() - timestamp) / 1000));

  if (seconds < 60) return 'Just now';

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} ${minutes === 1 ? 'minute' : 'minutes'} ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} ${hours === 1 ? 'hour' : 'hours'} ago`;

  const days = Math.floor(hours / 24);
  if (days < 30) return `${days} ${days === 1 ? 'day' : 'days'} ago`;

  const months = Math.floor(days / 30);
  if (months < 12) return `${months} ${months === 1 ? 'month' : 'months'} ago`;

  const years = Math.floor(months / 12);
  return `${years} ${years === 1 ? 'year' : 'years'} ago`;
};

export function IssueDetailsModal({
  issue,
  issueNumber,
  onClose,
  onIssueSaved,
}) {
  const [form, setForm] = useState({
    title: issue.title || '',
    description: issue.description || '',
    category: issue.category || 'Bug',
    priority: issue.priority || 'Medium',
    status: issue.status || 'Open',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.title.trim() || !form.description.trim()) {
      setError('Title and description are required.');
      return;
    }

    setLoading(true);

    try {
      const id = issue._id || issue.id;

      const response = await fetch(`/api/issues/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          title: form.title.trim(),
          description: form.description.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || data.error || 'Could not update issue.');
      }

      onIssueSaved(data.issue || data, true);
      onClose();
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !loading) onClose();
      }}
    >
      <div
        className="issue-details-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="issue-details-heading"
      >
        <div className="details-header">
          <div>
            <p className="details-issue-number">BT-{issueNumber}</p>
            <h2 id="issue-details-heading">Issue details</h2>
          </div>

          <button
            type="button"
            className="details-close"
            onClick={onClose}
            disabled={loading}
            aria-label="Close popup"
          >
            ×
          </button>
        </div>

        <div className="details-meta">
          <div>
            <span>Created</span>
            <strong>{timeAgo(issue.createdAt)}</strong>
          </div>
          <div>
            <span>Last updated</span>
            <strong>{timeAgo(issue.updatedAt || issue.createdAt)}</strong>
          </div>
        </div>

        <form onSubmit={handleSave}>
          <div className="details-form">
            {error && <div className="form-error">{error}</div>}

            <label>
              Issue title
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                maxLength={150}
                required
              />
            </label>

            <label>
              Description
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={5}
                required
              />
            </label>

            <div className="details-fields">
              <label>
                Type
                <select name="category" value={form.category} onChange={handleChange}>
                  <option value="Bug">Bug</option>
                  <option value="Feature">Feature</option>
                  <option value="Improvement">Improvement</option>
                </select>
              </label>

              <label>
                Priority
                <select name="priority" value={form.priority} onChange={handleChange}>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </label>
            </div>

            <label>
              Status
              <select name="status" value={form.status} onChange={handleChange}>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </label>
          </div>

          <div className="details-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
