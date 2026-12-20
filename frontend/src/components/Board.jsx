
import {
  STATUSES,
  StatusIcon,
  PriorityIcon,
  iid,
  ago
} from '../utils.jsx';

export function Board({
  issues,
  nums,
  onUpdate,
  onEdit,
  onView,
  onDelete,
  onCreate
}) {
  const drop = (e, status) => {
    e.preventDefault();
    e.currentTarget.classList.remove('over');

    const issue = issues.find(
      (item) => iid(item) === e.dataTransfer.getData('text/plain')
    );

    if (issue && issue.status !== status) {
      onUpdate(issue, { status });
    }
  };

  return (
    <div className="board">
      {STATUSES.map((status) => {
        const rows = issues.filter(
          (issue) => issue.status === status
        );

        return (
          <div
            key={status}
            className="col"
            onDragOver={(e) => {
              e.preventDefault();
              e.currentTarget.classList.add('over');
            }}
            onDragLeave={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) {
                e.currentTarget.classList.remove('over');
              }
            }}
            onDrop={(e) => drop(e, status)}
          >
            <div className="col-head">
              <StatusIcon s={status} />
              <b>{status}</b>
              <span className="muted">{rows.length}</span>
            </div>

            {rows.map((issue) => (
              <article
                key={iid(issue)}
                className="card"
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', iid(issue));
                  e.dataTransfer.effectAllowed = 'move';
                }}
                onClick={() => onView?.(issue)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onView?.(issue);
                  }
                }}
                role="button"
                tabIndex={0}
              >
                <div className="card-top">
                  <span className="key">
                    BT-{nums[iid(issue)]}
                  </span>
                  <PriorityIcon p={issue.priority} />
                </div>

                <p className="card-title">{issue.title}</p>

                <div className="card-meta">
                  <span className={`tag tag-${(issue.category || '').toLowerCase()}`}>
                    {issue.category}
                  </span>
                  <span className="muted">
                    {ago(issue.createdAt)}
                  </span>
                </div>

                <div className="card-actions">
                  <button
                    type="button"
                    className="icon-btn board-edit"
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
              </article>
            ))}

            <button
              type="button"
              className="board-create-btn"
              onClick={() => onCreate(status)}
            >
              + Add issue
            </button>
          </div>
        );
      })}
    </div>
  );
}
