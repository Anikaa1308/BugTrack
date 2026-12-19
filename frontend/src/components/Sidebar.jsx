import { useState } from 'react';
import './Sidebar.css';

/**
 * Sidebar - Navigation sidebar with BugTrack branding and links
 * 
 * Props:
 *   - activePage: current active page ('dashboard' | 'issues')
 *   - onNavigate: callback when navigation item is clicked
 *   - mobileOpen: whether the off-canvas sidebar is open on small screens
 */
export function Sidebar({ activePage, onNavigate, mobileOpen = false }) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'issues', label: 'All Issues', icon: '📋' },
  ];

  return (
    <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`} role="navigation" aria-label="Main navigation">
      <div className="sidebar-header">
        {!isCollapsed && (
          <div className="brand">
            <span className="brand-icon" aria-hidden="true">🐛</span>
            <span className="brand-text">BugTrack</span>
          </div>
        )}
        <button
          className="collapse-toggle"
          onClick={() => setIsCollapsed(!isCollapsed)}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!isCollapsed}
        >
          {isCollapsed ? '→' : '←'}
        </button>
      </div>

      <nav className="sidebar-nav">
        <ul role="list" aria-label="Navigation">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                className={`nav-item ${activePage === item.id ? 'active' : ''}`}
                onClick={() => onNavigate(item.id)}
                aria-current={activePage === item.id ? 'page' : undefined}
              >
                <span className="nav-icon" aria-hidden="true">{item.icon}</span>
                {!isCollapsed && <span className="nav-label">{item.label}</span>}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {!isCollapsed && (
        <div className="sidebar-footer">
          <p className="version">v1.0.0</p>
        </div>
      )}
    </aside>
  );
}