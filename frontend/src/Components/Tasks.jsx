import { useState, useEffect } from 'react';
import taskService from '../services/taskService';
import './Tasks.css';

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await taskService.getTasks();
      setTasks(response.data.tasks);
      setError('');
    } catch (err) {
      setError('Failed to load tasks');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();

    if (!newTask.title.trim()) {
      setError('Task title is required');
      return;
    }

    try {
      const response = await taskService.createTask(newTask);
      setTasks([response.data.task, ...tasks]);
      setNewTask({ title: '', description: '', priority: 'medium', dueDate: '' });
      setShowForm(false);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create task');
    }
  };

  const handleUpdateTask = async (taskId) => {
    try {
      const response = await taskService.updateTask(taskId, editData);
      setTasks(tasks.map(t => t._id === taskId ? response.data.task : t));
      setEditingId(null);
      setEditData({});
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update task');
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await taskService.deleteTask(taskId);
        setTasks(tasks.filter(t => t._id !== taskId));
        setError('');
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete task');
      }
    }
  };

  const handleToggleCompletion = async (taskId) => {
    try {
      const response = await taskService.toggleTaskCompletion(taskId);
      setTasks(tasks.map(t => t._id === taskId ? response.data.task : t));
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update task');
    }
  };

  const formatDate = (date) => {
    if (!date) return 'No date';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return '#e74c3c';
      case 'medium':
        return '#f39c12';
      case 'low':
        return '#3498db';
      default:
        return '#95a5a6';
    }
  };

  if (loading) {
    return <div className="tasks-container"><h3>Loading tasks...</h3></div>;
  }

  return (
    <div className="tasks-container">
      <div className="tasks-header">
        <h2>📋 My Tasks</h2>
        <button
          className="btn-create"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? '✕ Cancel' : '+ New Task'}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {showForm && (
        <form onSubmit={handleCreateTask} className="task-form">
          <div className="form-group">
            <input
              type="text"
              placeholder="Task title *"
              value={newTask.title}
              onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
              className="form-input"
              maxLength="100"
            />
            <span className="char-count">{newTask.title.length}/100</span>
          </div>

          <div className="form-group">
            <textarea
              placeholder="Description (optional)"
              value={newTask.description}
              onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
              className="form-textarea"
              maxLength="500"
              rows="3"
            />
            <span className="char-count">{newTask.description.length}/500</span>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Priority:</label>
              <select
                value={newTask.priority}
                onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                className="form-select"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div className="form-group">
              <label>Due Date:</label>
              <input
                type="date"
                value={newTask.dueDate}
                onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                className="form-input"
              />
            </div>
          </div>

          <button type="submit" className="btn-submit">Create Task</button>
        </form>
      )}

      {tasks.length === 0 ? (
        <div className="no-tasks">
          <p>No tasks yet. Create one to get started! 🚀</p>
        </div>
      ) : (
        <div className="tasks-list">
          {tasks.map((task) => (
            <div
              key={task._id}
              className={`task-item ${task.completed ? 'completed' : ''}`}
            >
              <div className="task-content">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggleCompletion(task._id)}
                  className="task-checkbox"
                />

                {editingId === task._id ? (
                  <div className="task-edit-form">
                    <input
                      type="text"
                      value={editData.title || task.title}
                      onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                      className="edit-input"
                    />
                    <textarea
                      value={editData.description || task.description}
                      onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                      className="edit-textarea"
                      rows="2"
                    />
                    <select
                      value={editData.priority || task.priority}
                      onChange={(e) => setEditData({ ...editData, priority: e.target.value })}
                      className="edit-select"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>
                ) : (
                  <div className="task-info">
                    <h4 className="task-title">{task.title}</h4>
                    {task.description && <p className="task-description">{task.description}</p>}
                    <div className="task-meta">
                      <span
                        className="priority-badge"
                        style={{ backgroundColor: getPriorityColor(task.priority) }}
                      >
                        {task.priority}
                      </span>
                      <span className="due-date">📅 {formatDate(task.dueDate)}</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="task-actions">
                {editingId === task._id ? (
                  <>
                    <button
                      onClick={() => handleUpdateTask(task._id)}
                      className="btn-action btn-save"
                      title="Save"
                    >
                      ✓
                    </button>
                    <button
                      onClick={() => {
                        setEditingId(null);
                        setEditData({});
                      }}
                      className="btn-action btn-cancel"
                      title="Cancel"
                    >
                      ✕
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        setEditingId(task._id);
                        setEditData({ ...task });
                      }}
                      className="btn-action btn-edit"
                      title="Edit"
                    >
                      ✎
                    </button>
                    <button
                      onClick={() => handleDeleteTask(task._id)}
                      className="btn-action btn-delete"
                      title="Delete"
                    >
                      🗑
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="tasks-stats">
        <span>{tasks.filter(t => !t.completed).length} active</span>
        <span>{tasks.filter(t => t.completed).length} completed</span>
        <span>{tasks.length} total</span>
      </div>
    </div>
  );
}
