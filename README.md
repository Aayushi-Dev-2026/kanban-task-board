# Sprint 5: The Kanban Task Board 🚀

## 📌 Project Overview
An enterprise-grade, state-driven Trello-style Task Management Board built entirely using React.js and initialized via Vite. This module shifts away from traditional, imperative DOM manipulation to a declarative, state-driven model where the DOM dynamically reacts to state mutations (useState).

This project fully satisfies all corporate specifications outlined for Phase 1 (Base MVP) and Phase 2 (UI/UX Polish & Persistence).

---

## 🛠️ Tech Stack & Architecture
* Frontend Library: React.js (Declarative UI structure)
* Build Tool: Vite (Optimized production bundles)
* State Management: React Hooks (useState, useEffect for synchronized cycles)
* Data Persistence: Browser localStorage API
* Styling: Clean, modern, component-focused Inline CSS with full responsive alignment.

---

## 🚀 Key Features Implemented

### 🔹 Phase 1: Base MVP & Component Logic (P0 Deliverables)
* 3-Column Architecture: Clear separation of concerns with distinct structural columns: To Do, In Progress, and Done.
* State-Driven Task Insertion: A controlled dynamic form that triggers immutable state mutations to inject new task objects into the To Do array seamlessly.
* Universal Task Deletion: A reliable clearance mechanism attached to each card component to efficiently filter out tasks and update the global board state instantly.
* Interactive State Mutation (Move Task): Contextual dropdown actions embedded in each card to shift and re-render them under different lifecycle columns by instantly mutating state.

### 🔹 Phase 2: UI/UX Polish & Data Persistence (P1 Features)
* Dynamic Priority System: Task creation is enriched with a Priority selection tier (High, Medium, Low). The UI conditionally evaluates this state to render high-contrast semantic indicators (High = Red border, Medium = Yellow border, Low = Green border).
* Inline Editing Toggle: Engineered an intuitive toggle state. Clicking directly on any card's text elements transforms standard copy into live editable fields for immediate inline modification and quick saving.
* Robust State Persistence: Hooks into the client's browser engine using localStorage. Application states persist securely across accidental hard page refreshes, preventing data loss.

---

## 📂 Directory Structure

kanban-task-board/
├── src/
│   ├── App.jsx        # Core State Machine, Event Handlers & Component Tree
│   ├── main.jsx       # Production Entry Point & React DOM Root Bootstrapper
│   └── index.css      # Base Layout Normalizations
├── package.json       # Dependency Configuration Scripts
└── README.md          # Engineering Documentation

---

## 🔧 Installation & Local Deployment

Follow these sequential terminal commands to clone and spin up the environment locally:

1. Clone the repository:
   git clone <your-repository-url>
   cd kanban-task-board

2. Install project dependencies: (Note: node_modules is strictly ignored in version control via .gitignore)
   **npm install**

3. Run the local development server:
   **npm run dev**
   
   *Open **http://localhost:5173** on your browser to inspect the runtime application.*

---

## 📷 System Screenshots

### 1. Production UI Kanban Board View
![Kanban Board View](kanban-board-view.png)

### 2. Dynamic Priority & Inline Editing View
![Priority and Editing](kanban-editing-view.png)

---

## 🔗 Live Demo
**View the site live here:** [https://kanban-task-board-flame.vercel.app/]

---
