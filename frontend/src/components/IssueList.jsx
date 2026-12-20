
import {
  PRIORITIES,
  StatusIcon,
  PriorityIcon,
  Pick,
  iid,
  ago
} from '../utils.jsx';

export function IssueList({
  issues,
  nums,
  onUpdate,
  onEdit,
  onView,
  onDelete,
  onCreate,
  isFiltered
}) {
  if (!issues.length) {
    return (
      <div className="empty">
        <p className="empty-title">
          {isFiltered ? 'No matching issues' : 'No issues yet'}
        </p>
        <p>
          {isFiltered
            ? 'Try a different search or clear filters.'
            : 'Create your first issue to get started.'}
        </p>
        <button className="btn btn-primary" onClick={() => onCreate()}>
          + Create issue
        </button>
      </div>
    );
  }

  return (
    <div className="list">
      {issues.map((issue) => (
        <div
          className="row"
          key={iid(issue)}
          onClick={() => onView?.(issue)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onView?.(issue);
            }
          }}
        >
          <span onClick={(e) => e.stopPropagation()}>
            <Pick
              label="Priority"
              value={issue.priority}
              options={PRIORITIES}
              icon={(p) => <PriorityIcon p={p} />}
              onChange={(value) =>
                onUpdate(issue, { priority: value })
              }
            />
          </span>

          <span className="key">
            BT-{nums[iid(issue)]}
          </span>

          <span onClick={(e) => e.stopPropagation()}>
            <Pick
              label="Status"
              value={issue.status}
              options={['Open', 'In Progress', 'Resolved']}
              icon={(value) => <StatusIcon s={value} />}
              onChange={(value) =>
                onUpdate(issue, { status: value })
              }
            />
          </span>

          <span className="row-title">
            {issue.title}
          </span>

          <span
            className={`tag tag-${(issue.category || '').toLowerCase()}`}
          >
            {issue.category}
          </span>

          <span className="muted row-date">
            {ago(issue.createdAt)}
          </span>

          <button
            type="button"
            className="icon-btn"
            title="Edit issue"
            aria-label={`Edit ${issue.title}`}
            onClick={(e) => {
              e.stopPropagation();
              onEdit(issue);
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
            </svg>
          </button>

          <button
            type="button"
            className="icon-btn del"
            title="Delete issue"
            aria-label={`Delete ${issue.title}`}
            onClick={(e) => {
              e.stopPropagation();
              onDelete(issue);
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 6h18" />
              <path d="M8 6V4h8v2" />
              <path d="m19 6-1 14H6L5 6" />
              <path d="M10 11v5M14 11v5" />
            </svg>
          </button>
        </div>
      ))}

      <button
        className="list-create-btn"
        type="button"
        onClick={() => onCreate()}
      >
        + Create issue
      </button>
    </div>
  );
}
