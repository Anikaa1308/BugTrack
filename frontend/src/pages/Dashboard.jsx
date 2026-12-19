
import { useEffect, useMemo, useState } from 'react';
import { Sidebar } from '../components/Sidebar.jsx';
import { SummaryCards } from '../components/SummaryCards.jsx';
import { IssuesTable } from '../components/IssuesTable.jsx';
import { CreateIssueModal } from '../components/CreateIssueModal.jsx';
import './Dashboard.css';

export default function Dashboard() {
  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [editingIssue, setEditingIssue] = useState(null);

  useEffect(() => {
    const fetchIssues = async () => {
      try {
        const response = await fetch('/api/issues');
        if (!response.ok) throw new Error('Failed to fetch issues');

        const data = await response.json();
        setIssues(Array.isArray(data) ? data : data.issues || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchIssues();
  }, []);

  const stats = {
    total: issues.length,
    open: issues.filter((issue) => issue.status === 'Open').length,
    inProgress: issues.filter((issue) => issue.status === 'In Progress').length,
    resolved: issues.filter((issue) => issue.status === 'Resolved').length,
  };

  const filteredIssues = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return issues;

    return issues.filter((issue) =>
      [
        issue.title,
        issue.description,
        issue.category,
        issue.priority,
        issue.status,
      ]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(term))
    );
  }, [issues, search]);

  const handleIssueSaved = (savedIssue, isEditing) => {
    if (isEditing) {
      setIssues((previousIssues) =>
        previousIssues.map((issue) =>
          String(issue._id || issue.id) ===
          String(savedIssue._id || savedIssue.id)
            ? savedIssue
            : issue
        )
      );
    } else {
      setIssues((previousIssues) => [savedIssue, ...previousIssues]);
    }

    setEditingIssue(null);
  };

  const handleEditClick = (issue) => {
    setEditingIssue(issue);
    setModalOpen(true);
  };

  const handleDeleteClick = async (issue) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${issue.title}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    const issueId = issue._id || issue.id;

    try {
      const response = await fetch(`/api/issues/${issueId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete issue. Please try again.');
      }

      setIssues((previousIssues) =>
        previousIssues.filter(
          (item) => String(item._id || item.id) !== String(issueId)
        )
      );
    } catch (err) {
      window.alert(err.message);
    }
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingIssue(null);
  };

  return (
    <div className="dashboard">
      <Sidebar
        activePage={activePage}
        onNavigate={(page) => {
          setActivePage(page);
          setSidebarOpen(false);
        }}
        mobileOpen={sidebarOpen}
      />

      <div className="dashboard-main" role="main">
        <header className="dashboard-header" role="banner">
          <div className="header-left">
            <button
              className="mobile-menu-toggle"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label={sidebarOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={sidebarOpen}
              type="button"
            >
              ☰
            </button>

            <div className="title-block">
              <h1 className="page-title">Dashboard</h1>
              <p className="page-subtitle">Track and manage your issues</p>
            </div>
          </div>

          <div className="header-right">
            <div className="search-wrapper" role="search">
              <svg
                className="search-icon"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="M21 21l-4.35-4.35"></path>
              </svg>

              <input
                type="search"
                className="search-input"
                placeholder="Search issues..."
                aria-label="Search issues"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <button
              className="btn btn-primary create-issue-btn"
              onClick={() => {
                setEditingIssue(null);
                setModalOpen(true);
              }}
              type="button"
            >
              + Create Issue
            </button>
          </div>
        </header>

        <main className="main-content">
          {loading ? (
            <div className="loading-state" aria-live="polite">
              <div className="spinner" aria-hidden="true"></div>
              <p>Loading issues...</p>
            </div>
          ) : error ? (
            <div className="error-state" role="alert">
              <p>{error}</p>
              <button
                className="btn btn-secondary"
                onClick={() => window.location.reload()}
                type="button"
              >
                Retry
              </button>
            </div>
          ) : (
            <>
              <SummaryCards stats={stats} />

              <IssuesTable
                issues={filteredIssues}
                isFiltered={search.trim() !== ''}
                onCreateClick={() => {
                  setEditingIssue(null);
                  setModalOpen(true);
                }}
                onEditClick={handleEditClick}
                onDeleteClick={handleDeleteClick}
              />
            </>
          )}
        </main>
      </div>

      {modalOpen && (
        <CreateIssueModal
          onClose={handleCloseModal}
          onIssueSaved={handleIssueSaved}
          issue={editingIssue}
          isEditing={Boolean(editingIssue)}
        />
      )}

      {sidebarOpen && (
        <div
          className="mobile-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}
    </div>
  );
}
