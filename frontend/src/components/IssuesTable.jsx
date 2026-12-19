
import { useMemo } from 'react';
import './IssuesTable.css';

export function IssuesTable({
  issues,
  onCreateClick,
  onEditClick,
  onDeleteClick,
  isFiltered = false,
}) {
  const hasIssues = Array.isArray(issues) && issues.length > 0;

  const emptyTitle = isFiltered ? 'No matching issues' : 'No issues yet';
  const emptyText = isFiltered
    ? 'Try a different search term.'
    : 'Get started by creating your first issue.';

  const sortedIssues = useMemo(() => {
    if (!hasIssues) return [];
    return [...issues].sort(
      (a, b) =>
        new Date(b.createdAt || b.created_at || 0) -
        new Date(a.createdAt || a.created_at || 0)
    );
  }, [issues, hasIssues]);

  const formatDate = (isoString) => {
    if (!isoString) return '—';
    try {
      return new Date(isoString).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return '—';
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Open': return 'status-open';
      case 'In Progress': return 'status-progress';
      case 'Resolved': return 'status-resolved';
      default: return '';
    }
  };

  const getPriorityBadgeClass = (priority) => {
    switch (priority) {
      case 'Low': return 'priority-low';
      case 'Medium': return 'priority-medium';
      case 'High': return 'priority-high';
      default: return '';
    }
  };

  const getCategoryBadgeClass = (category) => {
    switch (category) {
      case 'Bug': return 'category-bug';
      case 'Feature': return 'category-feature';
      case 'Improvement': return 'category-improvement';
      default: return '';
    }
  };

  return (
    <section className="issues-section" aria-label="Issues list">
      <div className="issues-header">
        <h2 className="issues-title">All Issues</h2>
        <button className="btn btn-primary" onClick={onCreateClick} type="button">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Create Issue
        </button>
      </div>

      <div className="table-wrapper">
        <table className="issues-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Priority</th>
              <th>Status</th>
              <th className="col-date">Created</th>
              <th className="col-actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            {hasIssues ? (
              sortedIssues.map((issue, index) => (
                <tr key={issue._id || issue.id || index}>
                  <td className="cell-title" title={issue.title}>
                    {issue.title}
                  </td>
                  <td>
                    <span className={`badge category-badge ${getCategoryBadgeClass(issue.category)}`}>
                      {issue.category || '—'}
                    </span>
                  </td>
                  <td>
                    <span className={`badge priority-badge ${getPriorityBadgeClass(issue.priority)}`}>
                      {issue.priority || '—'}
                    </span>
                  </td>
                  <td>
                    <span className={`badge status-badge ${getStatusBadgeClass(issue.status)}`}>
                      {issue.status || '—'}
                    </span>
                  </td>
                  <td className="col-date">
                    {formatDate(issue.createdAt || issue.created_at)}
                  </td>
                  <td className="col-actions">
                    <button
                      className="btn btn-ghost btn-icon edit-btn"
                      onClick={() => onEditClick(issue)}
                      aria-label={`Edit ${issue.title}`}
                      title="Edit issue"
                      type="button"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                      </svg>
                    </button>

                    <button
                      className="btn btn-ghost btn-icon delete-btn"
                      onClick={() => onDeleteClick(issue)}
                      aria-label={`Delete ${issue.title}`}
                      title="Delete issue"
                      type="button"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6l-1 14H6L5 6" />
                        <path d="M10 11v6M14 11v6" />
                        <path d="M9 6V4h6v2" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="empty-state-cell">
                  <div className="empty-state">
                    <svg className="empty-icon" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                    </svg>
                    <p className="empty-title">{emptyTitle}</p>
                    <p className="empty-text">{emptyText}</p>
                    <button className="btn btn-primary" onClick={onCreateClick} type="button">
                      Create Issue
                    </button>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
