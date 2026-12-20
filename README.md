# BugTrack – MERN Stack Issue Tracking System

BugTrack is a full-stack issue tracking application developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js). It provides a centralized interface for creating, organizing, tracking, and managing software issues through an interactive dashboard.

The application is designed to simplify issue management by allowing users to monitor issue statuses, assign priorities and categories, search and filter records, and manage issues through both List and Kanban Board views.

The project demonstrates full-stack application development, REST API integration, database management, frontend component development, input validation, error handling, and application testing.

---

## 1. Key Features

### Dashboard and Overview
- Provides an overview of the application's issue-tracking activity.
- Displays issue counts and status-based summaries.
- Includes sidebar navigation for Overview, All Issues, Active, Backlog, and Done.
- Provides quick access to different issue management sections.
- Updates dashboard information as issues are created, modified, or deleted.

### Issue Management – CRUD Operations
- Create new issues with a title, description, category, priority, and status.
- Retrieve and display individual issues and the complete issue collection.
- Edit existing issue details.
- Delete issues when they are no longer required.
- View complete issue information in a detailed popup.
- Automatically maintain creation and last-updated timestamps.
- Persist issue data in MongoDB Atlas so changes remain available after refreshing the application.

### List View
- Displays issues in a structured, continuous list.
- Shows relevant information such as issue title, priority, status, category, and creation time.
- Supports quick priority and status updates.
- Provides edit and delete actions.
- Allows users to open an issue to view and modify its complete details.
- Includes an option to create additional issues.

### Kanban Board View
- Organizes issues into three status-based columns:
  - Open
  - In Progress
  - Resolved
- Supports drag-and-drop functionality to move issues between columns.
- Updates the issue status when it is moved to another column.
- Allows users to create issues directly from the relevant status column.
- Provides access to issue details and editing functionality.

### Search and Filtering
- Search issues using relevant text.
- Filter issues by priority and category.
- Combine search and filter criteria to narrow down results.
- Clear applied filters to return to the complete issue collection.

### Issue Details and Editing
- Opens a detailed popup when an issue is selected.
- Displays the issue's title, description, category, priority, and status.
- Shows issue creation and last-updated information.
- Allows issue details to be edited directly within the popup.
- Keeps changes synchronized with the backend.

---

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| MongoDB Atlas | Cloud database for storing issue records |
| Mongoose | MongoDB object modelling, schema definition, and validation |
| Express.js | Backend framework for handling HTTP requests and API routes |
| Node.js | JavaScript runtime for the backend |
| React.js | Component-based frontend development |
| Vite | Frontend development server and production build tool |
| JavaScript | Application logic and functionality |
| HTML5 and CSS3 | Structure and styling of the user interface |
| Thunder Client | REST API testing and endpoint verification |
| ESLint | Frontend code quality and static analysis |
| Git and GitHub | Version control and source code management |
| Code0 | AI-assisted development through the VS Code extension |

---

## 3. Application Architecture

BugTrack follows a client-server architecture.

The React frontend communicates with the Express backend through REST API requests. The backend processes incoming requests through dedicated routes, interacts with MongoDB using Mongoose, and returns the appropriate response to the frontend.

### Architecture Diagram

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Dashboard and UI Components]
    C --> D[REST API Requests]
    D --> E[Express.js Server]
    E --> F[Issue Routes]
    F --> G[Mongoose Issue Model]
    G --> H[(MongoDB Atlas)]
    H --> G
    G --> E
    E --> D
    D --> B
```

### Frontend
The frontend is developed using React and organized into reusable components and pages.

It handles:
- Dashboard rendering and navigation.
- Issue creation and editing interfaces.
- List and Kanban Board views.
- Search and filtering.
- User interactions and state updates.
- Communication with the backend API.

### Backend
The backend uses Node.js and Express.js to expose RESTful API endpoints.

It handles:
- Incoming HTTP requests.
- CRUD operations for issues.
- Request validation.
- MongoDB database operations.
- Error handling and API responses.

### Database
MongoDB Atlas is used as the cloud database, with Mongoose providing the object modelling layer.

Issue records are stored as MongoDB documents. The schema defines the supported fields, data types, required values, enumerations, and automatic timestamps.

---

## 4. Database Design

The application uses an Issue model defined through Mongoose.

### Issue Schema

| Field | Data Type | Validation / Values |
|---|---|---|
| title | String | Required, trimmed |
| description | String | Required, trimmed |
| priority | String | Low, Medium, High |
| category | String | Bug, Feature, Improvement |
| status | String | Open, In Progress, Resolved |
| createdAt | Date | Automatically generated |
| updatedAt | Date | Automatically maintained |

### Database Operations

The backend supports:
- Creating issue documents.
- Retrieving all issue documents.
- Retrieving an individual issue using its MongoDB ID.
- Updating existing issue documents.
- Deleting issue documents.

Mongoose schema validation helps maintain consistent data and prevents unsupported enum values from being stored.

---

## 5. REST API Documentation

The backend exposes RESTful endpoints under:

`/api/issues`

| HTTP Method | Endpoint | Functionality |
|---|---|---|
| GET | `/api/issues` | Retrieve all issues |
| GET | `/api/issues/:id` | Retrieve an individual issue |
| POST | `/api/issues` | Create a new issue |
| PUT | `/api/issues/:id` | Update an existing issue |
| DELETE | `/api/issues/:id` | Delete an issue |

### API Functionality

**POST – Create Issue**

Accepts issue information in the request body and creates a new database record after validation.

**GET – Retrieve Issues**

Returns the collection of issues stored in MongoDB.

**GET by ID – Retrieve Individual Issue**

Uses the issue's MongoDB ObjectId to retrieve a specific record.

**PUT – Update Issue**

Updates the specified issue with the provided information and maintains its updated timestamp.

**DELETE – Delete Issue**

Removes the specified issue from the database.

---

## 6. Input Validation and Error Handling

Validation and error handling are implemented across the backend to improve data consistency and application reliability.

The application includes:

- Required-field validation for issue titles and descriptions.
- Trimming of text fields to avoid unnecessary whitespace.
- Enum validation for priority, category, and status.
- MongoDB ObjectId validation before performing ID-based operations.
- Handling of invalid issue IDs.
- Handling of Mongoose validation errors.
- Database connection error handling.
- Environment variable configuration to avoid hardcoding database credentials.

These checks help prevent invalid data from being processed and provide appropriate responses when requests cannot be completed.

---

## 7. Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js
- npm
- Git
- MongoDB Atlas account or a local MongoDB instance

### Step 1: Clone the Repository

```bash
git clone https://github.com/Anikaa1308/BugTrack.git
cd BugTrack
```

### Step 2: Configure the Backend

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory.

Use `.env.example` as a reference:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB connection string.

Do not commit the actual `.env` file or expose database credentials.

### Step 3: Start the Backend

```bash
node server.js
```

The backend runs at:

`http://localhost:5001`

### Step 4: Configure the Frontend

Open a separate terminal and navigate to the frontend directory:

```bash
cd BugTrack/frontend
npm install
```

### Step 5: Start the Frontend

```bash
npm run dev
```

The Vite development server runs at:

`http://localhost:5173`

Open the URL in your browser to access BugTrack.

---

## 8. Testing and Verification

Testing was performed across the database, backend APIs, and frontend application to verify the main functionality.

### 8.1 API Testing Using Thunder Client

Thunder Client was used to send HTTP requests to the backend and verify the REST API endpoints.

The following operations were tested:

| Test Case | HTTP Method | Expected Behaviour |
|---|---|---|
| Create issue | POST | Creates and returns a new issue |
| Retrieve all issues | GET | Returns the stored issue collection |
| Retrieve issue by ID | GET | Returns the matching issue |
| Update issue | PUT | Updates the selected issue |
| Delete issue | DELETE | Deletes the selected issue |
| Missing required fields | POST | Rejects invalid input |
| Invalid priority value | POST | Rejects unsupported enum values |
| Invalid MongoDB ID | GET/PUT/DELETE | Handles invalid IDs appropriately |

Thunder Client was used to inspect request payloads, HTTP responses, and the behaviour of the API during successful and unsuccessful requests.

### 8.2 Database Testing

MongoDB connectivity was tested independently using the database test script.

The connection test verified:
- Environment variables were loaded.
- The MongoDB connection string was available.
- A successful connection could be established with MongoDB Atlas.

### 8.3 Backend Model Testing

The Issue model was tested for:
- Successful creation of valid issue records.
- Required-field validation.
- Priority validation.
- Category validation.
- Status validation.

### 8.4 Frontend Testing

The frontend was manually tested for:
- Creating new issues.
- Editing existing issues.
- Deleting issues.
- Viewing complete issue details.
- Switching between List and Board views.
- Searching and filtering issues.
- Updating issue priority and status.
- Dragging and dropping issues between board columns.
- Verifying changes after refreshing the application.

### 8.5 Code Quality and Production Build

ESLint was used to identify unused variables and other JavaScript issues.

The following checks were successfully completed:

```bash
npm run lint
```

```bash
npm run build
```

The frontend passed ESLint with no errors or warnings, and Vite generated a successful production build.

---

## 9. Bug Fixing and Development Improvements

During development, the application was reviewed and refined to improve its functionality and reliability.

Some of the improvements included:

- Refining issue creation and editing workflows.
- Improving the issue details popup to support direct editing.
- Preventing overlapping or duplicate issue creation controls.
- Improving the organization of List and Board views.
- Refining status updates and drag-and-drop interactions.
- Correcting frontend lint issues.
- Configuring ESLint to exclude generated build files and dependencies.
- Verifying production build output.
- Checking database connectivity and API behaviour.

These changes were followed by manual verification and testing of the affected workflows.

---

## 10. AI-Assisted Development – Code0 Experience

Code0, accessed through its VS Code extension, was used as an AI-assisted development tool during selected stages of the project.

I used it to accelerate specific implementation tasks, reviewed the generated code, made necessary refinements, and independently verified the resulting functionality.

### Activity 1 – Express Server Setup

**Task:** Establish the initial backend server structure.

**Code0 assistance:** Used Code0 to assist with setting up the Express server, middleware, database connection integration, and server startup configuration.

**Independent verification:** Reviewed the server structure and verified that the backend started and exposed the expected routes.

**Outcome:** Established the initial backend foundation for the application.

### Activity 2 – MongoDB Atlas Integration

**Task:** Configure the application to connect to MongoDB Atlas.

**Code0 assistance:** Used Code0 to assist with creating the reusable Mongoose database connection module, loading environment variables, and handling connection errors.

**Independent verification:** Checked environment variable loading and executed the database connection test.

**Outcome:** Successfully established and verified the MongoDB Atlas connection.

### Activity 3 – Issue Model and Validation

**Task:** Define the issue data structure and validation rules.

**Code0 assistance:** Used Code0 to assist with creating the Mongoose Issue model, defining the supported fields, enum values, required fields, and timestamps.

**Independent verification:** Reviewed the schema and tested valid and invalid issue data through model tests.

**Outcome:** Created a structured issue model with validation rules.

### Activity 4 – REST API Implementation

**Task:** Implement backend CRUD functionality.

**Code0 assistance:** Used Code0 to assist with developing the issue routes and refining the update endpoint.

**Independent verification:** Tested API operations using Thunder Client, including creating, retrieving, updating, and deleting issues, as well as testing invalid inputs.

**Outcome:** Implemented and verified the core issue-management API.

### Activity 5 – Dashboard Redesign

**Task:** Improve the dashboard's overall interface and layout.

**Code0 assistance:** Code0 generated the dashboard redesign, including its overall visual structure and presentation.

**Independent verification:** Reviewed the generated interface, made minor UI refinements, and tested the dashboard's interaction with the existing issue-management functionality.

**Outcome:** Achieved a redesigned dashboard while retaining the application's core workflows.

### Overall Experience

Working with Code0 provided practical experience in AI-assisted software development. It helped accelerate selected implementation and UI design tasks while highlighting the importance of reviewing generated code, understanding the underlying implementation, testing functionality, and making independent corrections.

---

## 11. Known Limitations and Future Enhancements

### Current Scope and Limitations

BugTrack currently focuses on core issue tracking and management.

The current implementation does not include:
- User authentication and role-based access control.
- Team management and individual issue assignment.
- Real-time notifications.
- Activity history and audit logs.
- Advanced analytics and reporting.

These are outside the current implementation scope and can be considered for future development.

### Future Enhancements

Potential improvements include:

1. User authentication and authorization.
2. Team collaboration and issue assignment.
3. Email and in-app notifications.
4. Issue activity logs and history tracking.
5. Advanced analytics and dashboard reporting.
6. Due dates, labels, and additional issue-management options.

---

## 12. Screenshots and Demonstration

Screenshots of the working application will be added here to demonstrate its main features.

### Dashboard
![BugTrack Dashboard](screenshots/dashboard.jpeg)

### List View
![BugTrack List View](screenshots/list-view.jpeg)

### Kanban Board
![BugTrack Board View](screenshots/board-view.jpeg)

### Issue Details and Editing
![Edit Issue](screenshots/edit-issue.jpeg)

### Search and Filters
![Issue Filters](screenshots/filter.jpeg)

### API Testing with Thunder Client
![Thunder Client API Testing](screenshots/thunder-client.jpeg)

### AI-Assisted Development – CodeZero
![CodeZero](screenshots/CodeZero.jpeg)

## Application Demo

Watch the BugTrack walkthrough demonstrating the application's dashboard, issue creation and editing, search and filtering, List View, Kanban Board, and issue management functionality.

[▶ Watch BugTrack Demo](https://drive.google.com/file/d/1DwXusgu2d1YzzQypZqIBCNC6ZkjdeZW7/view?usp=sharing)
---

## 13. Repository

**GitHub Repository:**  
https://github.com/Anikaa1308/BugTrack

---

## 14. Developer

**Developed by:** Anika Gupta

**Project:** BugTrack – MERN Stack Issue Tracking System

**Source Code:** https://github.com/Anikaa1308/BugTrack