
import { useEffect, useMemo, useRef, useState } from 'react';
import { Sidebar } from '../components/Sidebar.jsx';
import { Overview } from '../components/Overview.jsx';
import { IssueList } from '../components/IssueList.jsx';
import { Board } from '../components/Board.jsx';
import { CreateIssueModal } from '../components/CreateIssueModal.jsx';
import { IssueDetailsModal } from '../components/IssueDetailsModal.jsx';
import { STATUSES, PRIORITIES, CATEGORIES, iid } from '../utils.jsx';
import './Dashboard.css';

const VIEWS = {
  dashboard: ['Overview'],
  issues: ['All issues'],
  active: ['Active', 'In Progress'],
  backlog: ['Backlog', 'Open'],
  done: ['Done', 'Resolved']
};

export default function Dashboard() {
  const [page, setPage] = useState('dashboard');
  const [layout, setLayout] = useState('list');
  const [menu, setMenu] = useState(false);
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(null);
  const [search, setSearch] = useState('');
  const [f, setF] = useState({ priority: '', category: '' });
  const [filterOpen, setFilterOpen] = useState(false);
  const [newIssueStatus, setNewIssueStatus] = useState('Open');
  const [toast, setToast] = useState('');
  const searchRef = useRef(null);

  const load = async () => {
    setLoading(true);
    setError('');

    try {
      const r = await fetch('/api/issues');

      if (!r.ok) throw new Error('Failed to fetch issues');

      const d = await r.json();
      setIssues(Array.isArray(d) ? d : d.issues || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    if (!toast) return;

    const t = setTimeout(() => setToast(''), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const openCreate = (status = 'Open') => {
    setEditing(null);
    setNewIssueStatus(status);
    setModal(true);
  };

  useEffect(() => {
    const h = (e) => {
      const typing = /INPUT|TEXTAREA|SELECT/.test(e.target.tagName);

      if (e.key === 'Escape' && !modal && !viewing) {
        searchRef.current?.blur();
        setFilterOpen(false);
      }

      if (typing || modal || viewing || e.metaKey || e.ctrlKey) return;

      if (e.key === 'c') {
        e.preventDefault();
        openCreate();
      }

      if (e.key === '/') {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };

    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [modal, viewing]);

  const nums = useMemo(() => {
    const m = {};

    [...issues]
      .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
      .forEach((issue, index) => {
        m[iid(issue)] = index + 1;
      });

    return m;
  }, [issues]);

  const counts = useMemo(
    () => ({
      total: issues.length,
      ...Object.fromEntries(
        STATUSES.map((status) => [
          status,
          issues.filter((issue) => issue.status === status).length
        ])
      )
    }),
    [issues]
  );

  const preset = VIEWS[page][1];

  const shown = useMemo(() => {
    const t = search.trim().toLowerCase();

    return issues
      .filter(
        (issue) =>
          (!preset || issue.status === preset) &&
          (!f.priority || issue.priority === f.priority) &&
          (!f.category || issue.category === f.category)
      )
      .filter(
        (issue) =>
          !t ||
          [
            issue.title,
            issue.description,
            issue.category,
            issue.priority,
            issue.status
          ].some((value) =>
            String(value || '').toLowerCase().includes(t)
          )
      )
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [issues, search, f, preset]);

  const update = async (issue, patch) => {
    const previous = issues;

    setIssues((current) =>
      current.map((item) =>
        iid(item) === iid(issue) ? { ...item, ...patch } : item
      )
    );

    try {
      const r = await fetch(`/api/issues/${iid(issue)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch)
      });

      if (!r.ok) throw new Error();

      const response = await r.json();
      const updated = response.issue || response;

      setIssues((current) =>
        current.map((item) =>
          iid(item) === iid(updated) ? updated : item
        )
      );

      setToast('Issue updated');
    } catch {
      setIssues(previous);
      setToast('Update failed');
    }
  };

  const remove = async (issue) => {
    if (!window.confirm(`Delete "${issue.title}"? This cannot be undone.`)) {
      return;
    }

    try {
      const r = await fetch(`/api/issues/${iid(issue)}`, {
        method: 'DELETE'
      });

      if (!r.ok) throw new Error();

      setIssues((current) =>
        current.filter((item) => iid(item) !== iid(issue))
      );

      if (viewing && iid(viewing) === iid(issue)) {
        setViewing(null);
      }

      setToast('Issue deleted');
    } catch {
      setToast('Delete failed');
    }
  };

  const saved = (issue, isEditing) => {
    setIssues((current) =>
      isEditing
        ? current.map((item) =>
            iid(item) === iid(issue) ? issue : item
          )
        : [issue, ...current]
    );

    setViewing(null);
    setEditing(null);
    setModal(false);
    setToast(isEditing ? 'Issue updated' : 'Issue created');
  };

  const edit = (issue) => {
    setEditing(issue);
    setModal(true);
  };

  const isIssues = page !== 'dashboard';

  return (
    <div className="dashboard">
      <Sidebar
        activePage={page}
        counts={counts}
        mobileOpen={menu}
        onCreate={openCreate}
        onNavigate={(nextPage) => {
          setPage(nextPage);
          setMenu(false);
          setViewing(null);
          setFilterOpen(false);
        }}
      />

      <div className="dashboard-main">
        <header className="dashboard-header">
          <div className="header-left">
            <button
              className="icon-btn mobile-menu-toggle"
              onClick={() => setMenu(!menu)}
              aria-label="Toggle menu"
            >
              ☰
            </button>

            <h1 className="page-title">{VIEWS[page][0]}</h1>

            {isIssues && (
              <span className="muted">{shown.length}</span>
            )}
          </div>

          <div className="header-right">
            <div className="search-wrapper" role="search">
              <input
                ref={searchRef}
                type="search"
                className="search-input"
                placeholder="Search…"
                aria-label="Search issues"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <kbd>/</kbd>
            </div>

            <button
              className="btn btn-primary"
              onClick={() => openCreate()}
            >
              + Create
            </button>
          </div>
        </header>

        {isIssues && (
          <div className="toolbar">
            <div className="seg" role="group" aria-label="Layout">
              {['list', 'board'].map((item) => (
                <button
                  key={item}
                  className={layout === item ? 'on' : ''}
                  onClick={() => setLayout(item)}
                >
                  {item === 'list' ? 'List' : 'Board'}
                </button>
              ))}
            </div>

            <div className="filter-wrapper">
              <button
                className="btn btn-secondary filter-toggle"
                onClick={() => setFilterOpen((open) => !open)}
                aria-expanded={filterOpen}
              >
                Filter <span>⌄</span>
              </button>

              {filterOpen && (
                <div className="filter-menu">
                  <label htmlFor="priority-filter">Priority</label>
                  <select
                    id="priority-filter"
                    value={f.priority}
                    onChange={(e) =>
                      setF({ ...f, priority: e.target.value })
                    }
                  >
                    <option value="">Any priority</option>
                    {PRIORITIES.map((priority) => (
                      <option key={priority} value={priority}>
                        {priority}
                      </option>
                    ))}
                  </select>

                  <label htmlFor="category-filter">Category</label>
                  <select
                    id="category-filter"
                    value={f.category}
                    onChange={(e) =>
                      setF({ ...f, category: e.target.value })
                    }
                  >
                    <option value="">Any category</option>
                    {CATEGORIES.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>

                  <button
                    className="link"
                    onClick={() => setF({ priority: '', category: '' })}
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        <main className="main-content">
          {loading ? (
            <div className="skeleton">
              {[...Array(6)].map((_, k) => <i key={k} />)}
            </div>
          ) : error ? (
            <div className="empty" role="alert">
              <p className="empty-title">{error}</p>
              <button className="btn btn-secondary" onClick={load}>
                Retry
              </button>
            </div>
          ) : !isIssues ? (
            <Overview
              issues={issues}
              nums={nums}
              onEdit={edit}
            />
          ) : layout === 'list' ? (
            <IssueList
              issues={shown}
              nums={nums}
              onUpdate={update}
              onEdit={edit}
              onView={setViewing}
              onDelete={remove}
              onCreate={openCreate}
              isFiltered={Boolean(search || f.priority || f.category)}
            />
          ) : (
            <Board
              issues={shown}
              nums={nums}
              onUpdate={update}
              onEdit={edit}
              onView={setViewing}
              onDelete={remove}
              onCreate={openCreate}
            />
          )}
        </main>
      </div>

      {viewing && (
        <IssueDetailsModal
          issue={viewing}
          issueNumber={nums[iid(viewing)]}
          onClose={() => setViewing(null)}
          onIssueSaved={saved}
        />
      )}

      {modal && (
        <CreateIssueModal
          onClose={() => {
            setModal(false);
            setEditing(null);
          }}
          onIssueSaved={saved}
          issue={editing}
          isEditing={Boolean(editing)}
          initialStatus={newIssueStatus}
        />
      )}

      {menu && (
        <div
          className="mobile-overlay"
          onClick={() => setMenu(false)}
        />
      )}

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}
