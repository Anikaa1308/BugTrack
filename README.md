# BugTrack — Issue Tracking System

A full-stack MERN application for managing, tracking, and organizing software issues through an interactive dashboard.

BugTrack provides a centralized workspace to create, update, monitor, and manage issues with different priorities, categories, and statuses.

## Features

### Dashboard
- Overview dashboard with issue summary cards and status counts.
- Sidebar navigation for Overview, All Issues, Active, Backlog, and Done.
- Search issues by title, description, category, priority, or status.

### Issue Management
- Create, edit, view, and delete issues.
- Detailed issue popup displaying issue number, title, description, category, priority, status, creation time, and last updated time.
- Edit issue details directly through the detailed popup.
- Persistent issue data stored in MongoDB Atlas.

### List View
- Centralized issue list with priority, status, category, and creation information.
- Update priority and status directly from the list.
- Quick edit and delete actions.
- Click an issue to view its complete details.

### Board View
- Kanban-style board with three columns:
  - Open
  - In Progress
  - Resolved
- Drag and drop issues between status columns.
- Create issues directly within individual status columns.
- Quick edit, delete, and detailed issue viewing.

### Filtering
- Filter issues by priority.
- Filter issues by category.
- Clear filters to restore the full issue list.

## Technology Stack

**Frontend**
- React.js
- Vite
- JavaScript
- HTML5
- CSS3

**Backend**
- Node.js
- Express.js
- REST API

**Database**
- MongoDB Atlas
- Mongoose

## Project Structure

```text
BugTrack/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Issue.js
│   ├── routes/
│   │   └── issueRoutes.js
│   ├── server.js
│   ├── test-issue.js
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── utils.jsx
│   │   ├── App.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Anikaa1308/BugTrack.git
cd BugTrack
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB Atlas connection string.

Start the backend:

```bash
node server.js
```

The backend runs at:

`http://localhost:5001`

### 3. Set up the frontend

Open a second terminal:

```bash
cd BugTrack/frontend
npm install
npm run dev
```

The frontend runs at:

`http://localhost:5173`

Open the frontend URL in your browser.

## API Endpoints

Base URL: `/api/issues`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/issues` | Retrieve all issues |
| GET | `/api/issues/:id` | Retrieve an issue by ID |
| POST | `/api/issues` | Create a new issue |
| PUT | `/api/issues/:id` | Update an existing issue |
| DELETE | `/api/issues/:id` | Delete an issue |

## Issue Data Model

Each issue contains:

| Field | Description |
|---|---|
| Title | Issue title |
| Description | Detailed issue description |
| Priority | Low, Medium, High |
| Category | Bug, Feature, Improvement |
| Status | Open, In Progress, Resolved |
| Created At | Issue creation timestamp |
| Updated At | Last modification timestamp |

## Testing

The application supports testing through:
- Browser-based frontend interactions.
- REST API requests using Postman or Thunder Client.
- Backend issue model tests.

## Future Enhancements

- User authentication and role-based access.
- Team collaboration and issue assignment.
- Notifications and activity tracking.
- Advanced reporting and analytics.

---

**Developed by Anika Gupta**

GitHub: https://github.com/Anikaa1308