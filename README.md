
# BugTrack – Issue Tracking System

BugTrack is a full-stack issue tracking application built using the MERN stack. It allows users to create, view, update, search, and delete issues through a simple and responsive dashboard.

## Features

- **Dashboard:** View all reported issues in one place.
- **Issue Management:** Create, edit, view, and delete issues.
- **Priority Management:** Categorize issues as Low, Medium, or High.
- **Status Tracking:** Track issues as Open, In Progress, or Resolved.
- **Issue Categories:** Organize issues into Bug, Feature, and Improvement.
- **Search:** Search issues by title, description, category, priority, and status.
- **Summary Cards:** View total, open, in-progress, and resolved issue counts.
- **Database Persistence:** Store issue records in MongoDB Atlas.

## Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3

### Backend
- Node.js
- Express.js
- REST API

### Database
- MongoDB Atlas
- Mongoose

## Project Structure

```text
BugTrack/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Issue.js
│   ├── routes/
│   │   └── issueRoutes.js
│   ├── server.js
│   ├── test-issue.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── index.css
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account

### 1. Clone the Repository

```bash
git clone https://github.com/Anikaa1308/BugTrack.git
cd BugTrack
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB connection string with your own MongoDB Atlas URI.

Start the backend:

```bash
node server.js
```

The backend runs at:

`http://localhost:5001`

### 3. Frontend Setup

Open another terminal:

```bash
cd BugTrack/frontend
npm install
npm run dev
```

The frontend runs at:

`http://localhost:5173`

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
| title | Issue title |
| description | Issue details |
| category | Bug, Feature, or Improvement |
| priority | Low, Medium, or High |
| status | Open, In Progress, or Resolved |
| createdAt | Creation timestamp |
| updatedAt | Last update timestamp |

## Testing

The backend includes a model test file:

```bash
cd backend
node test-issue.js
```

CRUD API operations can also be tested using Thunder Client or Postman.

## Future Enhancements

- User authentication and role-based access.
- Issue assignment to team members.
- Comments and activity history.
- Advanced filtering and sorting.
- Notifications for issue updates.

## Author

**Anika Gupta**

AI & Data Science Student

GitHub: [Anikaa1308](https://github.com/Anikaa1308)
