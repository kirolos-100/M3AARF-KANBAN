# Kanban Board — Frontend Developer Assessment

This project is built as part of **applying for the Frontend Developer position at M3aarf.**

A feature-rich, drag-and-drop Kanban task management board built with **Next.js 16**, **Material UI**, **React Query**, and **json-server**, following the assessment requirements.

---

## 🎯 Objective

Build a Kanban-style ToDo dashboard with **4 columns**:

* Backlog
* In Progress
* Review
* Done

Each task includes:

* **Title**
* **Description**
* **Column (status)**

---

## ✨ Features

* **4-Column Kanban Board** — Backlog, In Progress, Review, Done
* **Drag & Drop** — Move tasks between columns with instant optimistic updates
* **CRUD Operations** — Create, edit, and delete tasks using dialogs
* **Search Functionality** — Filter tasks by title or description (debounced)
* **Infinite Scroll / Pagination** — Efficient task loading per column
* **Responsive Design** — Works smoothly across all screen sizes
* **Priority Badges** *(Bonus)* — Visual HIGH / MEDIUM / LOW indicators
* **Dynamic Columns** *(Extended Feature)* — Custom columns stored in localStorage
* **SSR Safe** — Hydration-safe drag-and-drop using `useSyncExternalStore`

---

## 🛠 Tech Stack

| Layer            | Technology                         |
| ---------------- | ---------------------------------- |
| Framework        | Next.js 16 (App Router, Turbopack) |
| UI               | Material UI v6                     |
| Drag & Drop      | @hello-pangea/dnd                  |
| Data Fetching    | TanStack React Query v5            |
| HTTP Client      | Axios                              |
| State Management | Zustand                            |
| Mock API         | json-server                        |
| Language         | TypeScript                         |

---

## 📂 Project Structure

```
src/
├── api/            # Axios HTTP functions (fetchTasks, createTask, etc.)
├── app/            # Next.js App Router (layout, page, globals.css)
├── components/     # UI Components
│   ├── BoardColumn.tsx
│   ├── ColumnDialog.tsx
│   ├── DeleteDialog.tsx
│   ├── Header.tsx
│   ├── KanbanBoard.tsx
│   ├── TaskCard.tsx
│   └── TaskDialog.tsx
├── hooks/          # React Query hooks
├── providers/      # Theme & Query providers
├── store/          # Zustand stores
├── theme/          # MUI configuration
└── types/          # TypeScript types
```

---

## 🚀 Getting Started

### Prerequisites

* Node.js ≥ 18
* npm ≥ 9

### Installation

```bash
git clone <repo-url>
cd kanban-board
npm install
```

---

## ▶️ Running the App

Start both the frontend and the mock API:

```bash
# Terminal 1 — Start API (port 4000 as per assessment)
npm run server

# Terminal 2 — Start Next.js app
npm run dev
```

Open:
http://localhost:3000

---

## 📡 API (json-server)

Runs on: **http://localhost:4000**

### Endpoints

| Method | Endpoint                | Description     |
| ------ | ----------------------- | --------------- |
| GET    | /tasks?_page=1&_limit=6 | Paginated tasks |
| GET    | /tasks?q=search         | Search tasks    |
| POST   | /tasks                  | Create task     |
| PATCH  | /tasks/:id              | Update task     |
| DELETE | /tasks/:id              | Delete task     |

---

## 🧩 Key Implementation Details

* **React Query Caching** — Efficient server-state management
* **Optimistic Updates** — Instant UI updates with rollback support
* **Infinite Queries** — Seamless pagination per column
* **Drag & Drop** — Smooth UX using @hello-pangea/dnd
* **State Isolation** — UI state (Zustand) separated from server data

---

## 📜 Available Scripts

| Script         | Description                   |
| -------------- | ----------------------------- |
| npm run dev    | Start development server      |
| npm run build  | Build for production          |
| npm start      | Run production build          |
| npm run server | Start json-server (port 4000) |
| npm run lint   | Run ESLint                    |

---

## 📦 Submission Notes

This repository includes:

* ✅ Full source code
* ✅ README with setup instructions
* ✅ Clean, structured architecture
* ✅ Optional enhancements beyond requirements

> A live deployment link can be added if required.

