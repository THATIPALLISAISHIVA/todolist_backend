import { useState, useEffect } from 'react';
import './App.css';

const API_BASE_URL = 'http://localhost:8080/api/tasks';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleResponse = async (response) => {
    if (!response.ok) {
      let msg = `HTTP error! status: ${response.status}`;
      try {
        const errJson = await response.json();
        msg = errJson.message || msg;
      } catch (e) {
        // use default message
      }
      throw new Error(msg);
    }
    if (response.status === 204) return null;
    return response.json();
  };

  const fetchTasks = async () => {
    try {
      setError('');
      const res = await fetch(API_BASE_URL);
      const data = await handleResponse(res);
      setTasks(data);
    } catch (err) {
      setError(err.message);
    }
  };

  const createTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      setError('');
      const res = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
      });
      const data = await handleResponse(res);
      setTasks([...tasks, data]);
      setTitle('');
    } catch (err) {
      setError(err.message);
    }
  };

  const toggleTask = async (id) => {
    try {
      setError('');
      const res = await fetch(`${API_BASE_URL}/${id}/toggle`, {
        method: 'PUT',
      });
      const data = await handleResponse(res);
      setTasks(tasks.map(t => t.id === id ? data : t));
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteTask = async (id) => {
    try {
      setError('');
      const res = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
      });
      await handleResponse(res);
      setTasks(tasks.filter(t => t.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const updateTask = async (id) => {
    if (!editingTitle.trim()) return;
    try {
      setError('');
      const res = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: editingTitle }),
      });
      const data = await handleResponse(res);
      setTasks(tasks.map(t => t.id === id ? data : t));
      setEditingId(null);
      setEditingTitle('');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="app-container">
      <h1>Todo Application</h1>

      {error && (
        <div className="error-alert">
          <span><strong>Error:</strong> {error}</span>
          <button className="error-close" onClick={() => setError('')}>&times;</button>
        </div>
      )}

      <form onSubmit={createTask} className="task-form">
        <input
          type="text"
          className="task-input"
          placeholder="Add a new task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <button type="submit" className="btn btn-primary">Add</button>
      </form>

      <div className="task-list">
        {tasks.map(task => (
          <div key={task.id} className={`task-card ${task.completed ? 'completed' : ''}`}>
            {editingId === task.id ? (
              <div className="edit-mode">
                <input
                  type="text"
                  className="edit-input"
                  value={editingTitle}
                  onChange={(e) => setEditingTitle(e.target.value)}
                  autoFocus
                />
                <button className="btn btn-primary btn-sm" onClick={() => updateTask(task.id)}>Save</button>
                <button className="btn btn-outline-secondary btn-sm" onClick={() => setEditingId(null)}>Cancel</button>
              </div>
            ) : (
              <>
                <div className="task-content">
                  <input
                    type="checkbox"
                    className="task-checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                  />
                  <span className="task-title" onClick={() => toggleTask(task.id)}>{task.title}</span>
                </div>
                <div className="task-actions">
                  <button className="btn btn-outline-secondary btn-sm" onClick={() => {
                    setEditingId(task.id);
                    setEditingTitle(task.title);
                  }}>Edit</button>
                  <button className="btn btn-outline-danger btn-sm" onClick={() => deleteTask(task.id)}>Delete</button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
