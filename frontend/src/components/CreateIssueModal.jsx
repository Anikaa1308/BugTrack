import { useState } from 'react';
import './CreateIssueModal.css';

const INITIAL_FORM = {
  title: '',
  description: '',
  priority: 'Medium',
  category: 'Bug',
  status: 'Open',
};

export function CreateIssueModal({
  onClose,
  onIssueSaved,
  issue,
  isEditing,
}) {
  const [form, setForm] = useState(() => ({
    title: issue?.title || '',
    description: issue?.description || '',
    priority: issue?.priority || 'Medium',
    category: issue?.category || 'Bug',
    status: issue?.status || 'Open',
  }));

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!form.title.trim()) {
      setError('Please enter an issue title.');
      return;
    }

    if (!form.description.trim()) {
      setError('Please enter an issue description.');
      return;
    }

    setLoading(true);

    try {
      const url = isEditing
        ? `/api/issues/${issue._id || issue.id}`
        : '/api/issues';

      const response = await fetch(url, {
        method: isEditing ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...form,
          title: form.title.trim(),
          description: form.description.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.message || data.error || 'Unable to save issue.'
        );
      }

      const savedIssue = data.issue || data;

      onIssueSaved(savedIssue, isEditing);
      onClose();
    } catch (saveError) {
      setError(saveError.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="modal-header">
          <div>
            <h2 id="modal-title">
              {isEditing ? 'Edit issue' : 'Create issue'}
            </h2>
            <p>
              {isEditing
                ? 'Update the issue details below.'
                : 'Add a new issue to your project.'}
            </p>
          </div>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {error && (
              <div className="form-error" role="alert">
                {error}
              </div>
            )}

            <label>
              Issue title *
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Enter issue title"
                maxLength={150}
                required
              />
            </label>

            <label>
              Description *
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Describe the issue..."
                rows={4}
                required
              />
            </label>

            <div className="form-row">
              <label>
                Priority
                <select
                  name="priority"
                  value={form.priority}
                  onChange={handleChange}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </label>

              <label>
                Category
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                >
                  <option value="Bug">Bug</option>
                  <option value="Feature">Feature</option>
                  <option value="Improvement">Improvement</option>
                </select>
              </label>
            </div>

            <label>
              Status
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </label>
          </div>

          <div className="modal-footer">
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
              {loading
                ? 'Saving...'
                : isEditing
                  ? 'Save changes'
                  : 'Create issue'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}