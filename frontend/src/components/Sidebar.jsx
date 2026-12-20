
import { useState } from 'react';
import { StatusIcon } from '../utils.jsx';

export function Sidebar({
  activePage,
  onNavigate,
  counts = {},
  mobileOpen
}) {
  const [collapsed, setCollapsed] = useState(false);

  const Item = ({ id, label, icon, count }) => (
    <li>
      <button
        className={`nav-item ${activePage === id ? 'active' : ''}`}
        onClick={() => onNavigate(id)}
        title={label}
        aria-current={activePage === id ? 'page' : undefined}
      >
        <span className="nav-icon">{icon}</span>

        {!collapsed && (
          <>
            <span className="nav-label">{label}</span>
            {count != null && (
              <span className="nav-count">{count}</span>
            )}
          </>
        )}
      </button>
    </li>
  );

  const grid = (
    <svg width="14" height="14" viewBox="0 0 14 14"
      fill="none" stroke="currentColor" strokeWidth="1.4">
      <rect x="1.5" y="1.5" width="4.5" height="4.5" rx="1" />
      <rect x="8" y="1.5" width="4.5" height="4.5" rx="1" />
      <rect x="1.5" y="8" width="4.5" height="4.5" rx="1" />
      <rect x="8" y="8" width="4.5" height="4.5" rx="1" />
    </svg>
  );

  const list = (
    <svg width="14" height="14" viewBox="0 0 14 14"
      fill="none" stroke="currentColor" strokeWidth="1.4"
      strokeLinecap="round">
      <path d="M2 3.5h10M2 7h10M2 10.5h6" />
    </svg>
  );

  return (
    <aside
      className={`sidebar ${collapsed ? 'collapsed' : ''} ${
        mobileOpen ? 'mobile-open' : ''
      }`}
      aria-label="Main navigation"
    >
      <div className="sidebar-header">
        <div className="brand">
          {!collapsed && <span className="brand-text">BugTrack</span>}
        </div>

        <button
          className="icon-btn"
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? '»' : '«'}
        </button>
      </div>

      <nav className="sidebar-nav">
        <ul>
          <Item id="dashboard" label="Overview" icon={grid} />
          <Item id="issues" label="All issues" icon={list} count={counts.total} />
        </ul>

        {!collapsed && <p className="nav-section">Views</p>}

        <ul>
          <Item
            id="active"
            label="Active"
            icon={<StatusIcon s="In Progress" />}
            count={counts['In Progress']}
          />

          <Item
            id="backlog"
            label="Backlog"
            icon={<StatusIcon s="Open" />}
            count={counts.Open}
          />

          <Item
            id="done"
            label="Done"
            icon={<StatusIcon s="Resolved" />}
            count={counts.Resolved}
          />
        </ul>
      </nav>

      {!collapsed && (
        <div className="sidebar-footer">
          Press <kbd>/</kbd> to search
        </div>
      )}
    </aside>
  );
}
