import { useState, useEffect } from 'react';

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('kanban_tasks');
    if (savedTasks) return JSON.parse(savedTasks);
    return [
      { id: '1', title: 'Task One', description: 'This is the description for task one.', status: 'To Do', priority: 'Medium' },
      { id: '2', title: 'Task Two', description: 'This is the description for task two.', status: 'In Progress', priority: 'High' },
      { id: '3', title: 'Task Three', description: 'This is the description for task three.', status: 'Done', priority: 'Low' }
    ];
  });

  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');

  // Inline Editing states (Phase 2 Requirement)
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');

  useEffect(() => {
    localStorage.setItem('kanban_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newTask = {
      id: Date.now().toString(),
      title,
      description,
      status: 'To Do',
      priority
    };

    setTasks([...tasks, newTask]);
    setTitle('');
    setDescription('');
    setPriority('Medium');
  };

  const moveTask = (taskId, newStatus) => {
    const updatedTasks = tasks.map((task) => {
      if (task.id === taskId) {
        return { ...task, status: newStatus };
      }
      return task;
    });
    setTasks(updatedTasks);
  };

  const deleteTask = (taskId) => {
    const updatedTasks = tasks.filter((task) => task.id !== taskId);
    setTasks(updatedTasks);
  };

  // Start Inline Editing
  const startEditing = (task) => {
    setEditingTaskId(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description);
  };

  // Save Inline Edited Task
  const saveTaskEdit = (taskId) => {
    if (!editTitle.trim()) return;
    const updatedTasks = tasks.map((task) => {
      if (task.id === taskId) {
        return { ...task, title: editTitle, description: editDescription };
      }
      return task;
    });
    setTasks(updatedTasks);
    setEditingTaskId(null); // Turn off editing mode
  };

  const getBorderColor = (taskPriority) => {
    switch (taskPriority) {
      case 'High':
        return '4px solid #ef4444';
      case 'Medium':
        return '4px solid #eab308';
      case 'Low':
        return '4px solid #22c55e';
      default:
        return '1px solid #e5e7eb';
    }
  };

  const columns = ['To Do', 'In Progress', 'Done'];

  return (
    <div style={{ backgroundColor: '#f3f4f6', minHeight: '100vh', padding: '24px', fontFamily: 'sans-serif' }}>
      <header style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '30px', fontWeight: 'bold', color: '#1f2937', textAlign: 'center' }}>Kanban Task Board</h1>
      </header>

      {/* Add Task Form */}
      <div style={{ maxWidth: '448px', margin: '0 auto 40px auto', backgroundColor: '#ffffff', padding: '24px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', border: '1px solid #e5e7eb' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#374151', marginBottom: '16px' }}>Add New Task</h2>
        <form onSubmit={handleAddTask} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#4b5563', marginBottom: '4px' }}>Task Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }}
              placeholder="Enter title"
              required
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#4b5563', marginBottom: '4px' }}>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }}
              placeholder="Enter description"
              rows="3"
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#4b5563', marginBottom: '4px' }}>Priority</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box', backgroundColor: '#fff', cursor: 'pointer' }}
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
          <button
            type="submit"
            style={{ width: '100%', backgroundColor: '#2563eb', color: '#ffffff', padding: '8px 0', borderRadius: '4px', fontWeight: '500', cursor: 'pointer', border: 'none' }}
          >
            Add Task
          </button>
        </form>
      </div>

      {/* Kanban Columns */}
      <div style={{ display: 'flex', gap: '24px', maxWidth: '1280px', margin: '0 auto', flexWrap: 'wrap' }}>
        {columns.map((column) => (
          <div 
            key={column} 
            style={{ flex: '1', minWidth: '300px', backgroundColor: '#f9fafb', borderRadius: '8px', padding: '16px', boxShadow: '0 1px 2px rgba(0,0,0,0.05)', borderTop: '4px solid #3b82f6', minHeight: '500px' }}
          >
            <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#374151', marginBottom: '16px' }}>{column}</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {tasks
                .filter((task) => task.status === column)
                .map((task) => (
                  <div 
                    key={task.id} 
                    style={{ 
                      backgroundColor: '#ffffff', 
                      padding: '16px', 
                      borderRadius: '4px', 
                      boxShadow: '0 1px 2px rgba(0,0,0,0.05)', 
                      borderLeft: getBorderColor(task.priority),
                      borderTop: '1px solid #e5e7eb',
                      borderRight: '1px solid #e5e7eb',
                      borderBottom: '1px solid #e5e7eb',
                      position: 'relative' 
                    }}
                  >
                    <button
                      onClick={() => deleteTask(task.id)}
                      style={{ position: 'absolute', top: '12px', right: '12px', background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '14px', padding: '0' }}
                      title="Delete Task"
                    >
                      ❌
                    </button>

                    {/* Conditional Rendering for Inline Editing (Phase 2) */}
                    {editingTaskId === task.id ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '12px', marginRight: '24px' }}>
                        <input 
                          type="text" 
                          value={editTitle} 
                          onChange={(e) => setEditTitle(e.target.value)}
                          style={{ width: '100%', padding: '4px 8px', fontSize: '14px', fontWeight: 'bold', border: '1px solid #3b82f6', borderRadius: '4px' }}
                        />
                        <textarea 
                          value={editDescription} 
                          onChange={(e) => setEditDescription(e.target.value)}
                          style={{ width: '100%', padding: '4px 8px', fontSize: '13px', border: '1px solid #3b82f6', borderRadius: '4px' }}
                          rows="2"
                        />
                        <button 
                          onClick={() => saveTaskEdit(task.id)}
                          style={{ alignSelf: 'flex-start', padding: '4px 12px', fontSize: '12px', backgroundColor: '#10b981', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: '500' }}
                        >
                          Save 💾
                        </button>
                      </div>
                    ) : (
                      // Normal Mode: Clicking title or description opens Edit mode
                      <div onClick={() => startEditing(task)} style={{ cursor: 'pointer' }} title="Click text to edit inline">
                        <h3 style={{ margin: '0 32px 4px 0', fontWeight: 'bold', color: '#1f2937', wordBreak: 'break-word' }}>{task.title}</h3>
                        <p style={{ margin: '0 0 4px 0', fontSize: '14px', color: '#4b5563', wordBreak: 'break-word' }}>{task.description}</p>
                      </div>
                    )}
                    
                    <span style={{ 
                      fontSize: '11px', 
                      fontWeight: 'bold',
                      color: task.priority === 'High' ? '#ef4444' : task.priority === 'Medium' ? '#d97706' : '#16a34a',
                      display: 'inline-block',
                      marginBottom: '12px'
                    }}>
                      Priority: {task.priority}
                    </span>
                    
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #f3f4f6', paddingTop: '8px' }}>
                      <span style={{ fontSize: '12px', color: '#9ca3af' }}>Move to:</span>
                      <select 
                        value={task.status} 
                        onChange={(e) => moveTask(task.id, e.target.value)}
                        style={{ padding: '4px 8px', fontSize: '13px', borderRadius: '4px', border: '1px solid #d1d5db', backgroundColor: '#fff', color: '#374151', cursor: 'pointer' }}
                      >
                        {columns.map((col) => (
                          <option key={col} value={col}>{col}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;