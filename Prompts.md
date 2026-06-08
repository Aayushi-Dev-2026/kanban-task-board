# 🚀 Mission 5: AI Interaction Log - Kanban Task Board

## 🛠️ Phase 1: Project Setup & Base Architecture

**User Prompt:**
"I am starting Mission 5 (Kanban Task Board) Sprint 5 - Phase 1 for my internship. I need a modern, state-driven React component layout using Vite. The interface must feature 3 distinct columns: 'To Do', 'In Progress', and 'Done'. Provide a clean structural schema where tasks are managed as an array of objects inside the state, along with dynamic inline JavaScript styling for complete component isolation. Include text fields to add new tasks and a simple status dropdown on each card."

**AI Response:**
```javascript
import React, { useState } from 'react';

export default function App() {
  // Controlled state machine for immutable task routing
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Task One', description: 'Sample task', status: 'To Do', priority: 'Medium' }
  ]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleAddTask = (e) => {
    /* Pure mutation logic to append new task objects into array state */
  };

  const handleDeleteTask = (taskId) => {
    /* Non-destructive logic using .filter() to slice matching task entries */
  };

  const handleMoveTask = (taskId, newStatus) => {
    /* State-driven property modification mapping old array into new states */
  };

  return (
    <div style={{ display: 'flex', gap: '20px', padding: '20px' }}>
      
    </div>
  );
}
```

**User Prompt:**
"I am facing an issue with column rendering. When I filter tasks by status inside the JSX columns using tasks.filter(t => t.status === 'To Do'), it renders fine initially, but when I clear a column, it causes layout shifts. What is the clean engineering way to map filtered data inside separate columns without disrupting flexbox alignment?"

**AI Response:**
```javascript
// Recommended structural layout wrapper for isolated columns
const renderColumn = (columnStatus, columnTitle) => {
  const filteredTasks = tasks.filter(task => task.status === columnStatus);
  return (
    <div style={{ flex: 1, minWidth: '250px', background: '#f4f5f7', borderRadius: '8px' }}>
      <h3>{columnTitle} ({filteredTasks.length})</h3>
      {filteredTasks.map(task => (
        /* Isolated Task Card Shell Component */
        <div key={task.id} style={{ padding: '10px', margin: '10px 0' }}>{task.title}</div>
      ))}
    </div>
  );
};
```

## 🎨 Phase 2: Professional Layout, Data Persistence & Inline Editing

**User Prompt:**
"The base component layout for my Kanban board is operational. Now, I need to implement Phase 2 configurations. Can you enhance this with browser localStorage synchronization so the data persists across page refreshes? Also, introduce a priority schema (High, Medium, Low) that renders conditional visual indicators (Red, Yellow, Green borders) on each card. Finally, create a toggle state to swap task descriptions into live editable fields when clicked, with a Save button to persist changes."

**AI Response:**
```javascript
// Synchronizing internal system pools with client engine memory
useEffect(() => {
  /* Dynamic extraction and mounting of pre-existing JSON pools on initial render */
}, []);

useEffect(() => {
  /* Serialized synchronization hook storing data pools instantly upon array changes */
}, [tasks]);

// Handler evaluating text node swaps for inplace content editing
const handleSaveEdit = (taskId) => {
  setTasks(prevTasks => 
    prevTasks.map(task => 
      task.id === taskId ? { ...task, title: editTitle, description: editDesc } : task
    )
  );
  setEditingId(null); // Clear active tracking context pointer
};

// Pure utility mapping semantic priority labels to explicit CSS templates
const getBorderColor = (priority) => {
  /* Evaluates conditional colors: High -> Red, Medium -> Yellow, Low -> Green */
};
```

**User Prompt:**
"When I refresh the page, my lazy initialization for localStorage throws an 'Unexpected token u in JSON at position 0' error if the storage key is completely empty. How can I structure a defensive parsing mechanism inside my hook initialization step to prevent this runtime crash?"

**AI Response:**
```javascript
// Safe state initialization defense pattern
const [tasks, setTasks] = useState(() => {
  try {
    const savedTasks = localStorage.getItem('kanban_tasks');
    return savedTasks ? JSON.parse(savedTasks) : getDefaultTasks();
  } catch (error) {
    console.error("State hydration failed, falling back to default pools", error);
    return getDefaultTasks();
  }
});
```

**User Prompt:**
"I am implementing the inline editing feature. Currently, when I click on a task card's title to edit it, all other task cards switch into edit mode simultaneously. How do I structurally isolate the active edit tracking state so that only the specifically clicked card displays input text fields?"

**AI Response:**
```javascript
// Component level conditional node switching template
{editingTaskId === task.id ? (
  <div>
    <input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
    <textarea value={editDescription} onChange={(e) => setEditDescription(e.target.value)} />
    <button onClick={() => saveTaskEdit(task.id)}>Save 💾</button>
  </div>
) : (
  <div onClick={() => startEditing(task)}>
    <h4>{task.title}</h4>
    <p>{task.description}</p>
  </div>
)}
```

**User Prompt:**
"The priority state handler on my task form works, but when I assign the status property from the card select dropdown, the synthetic event loses context on rapid clicks. Can you provide a robust, inline onChange definition that triggers the mutation safely?"

**AI Response:**
```javascript
// Semantic drop-down state mutation event router
<select 
  value={task.status} 
  onChange={(e) => handleMoveTask(task.id, e.target.value)}
  style={{ padding: '5px', borderRadius: '4px', border: '1px solid #ccc' }}
>
  <option value="To Do">To Do</option>
  <option value="In Progress">In Progress</option>
  <option value="Done">Done</option>
</select>
```

**User Prompt:**
"I am sync-saving tasks via useEffect. However, when I pass the storage synchronization logic without carefully managing the dependency array, it triggers an infinite rendering loop that freezes the browser tab. How do I safely structure the dependencies so that sync only triggers on explicit state mutations?"

**AI Response:**
```javascript
// Properly constrained side-effect handler
useEffect(() => {
  localStorage.setItem('kanban_tasks', JSON.stringify(tasks));
  // Explicitly passing 'tasks' ensures isolation from other form control state cycles
}, [tasks]);
```