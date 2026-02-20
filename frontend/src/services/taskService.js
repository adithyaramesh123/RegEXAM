import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const taskService = {
  // Get all tasks
  getTasks: async () => {
    const response = await axios.get(`${API_URL}/api/tasks`, {
      withCredentials: true
    });
    return response;
  },

  // Create a task
  createTask: async (taskData) => {
    const response = await axios.post(`${API_URL}/api/tasks`, taskData, {
      withCredentials: true
    });
    return response;
  },

  // Update a task
  updateTask: async (taskId, taskData) => {
    const response = await axios.put(`${API_URL}/api/tasks/${taskId}`, taskData, {
      withCredentials: true
    });
    return response;
  },

  // Delete a task
  deleteTask: async (taskId) => {
    const response = await axios.delete(`${API_URL}/api/tasks/${taskId}`, {
      withCredentials: true
    });
    return response;
  },

  // Toggle task completion status
  toggleTaskCompletion: async (taskId) => {
    const response = await axios.patch(`${API_URL}/api/tasks/${taskId}/toggle`, {}, {
      withCredentials: true
    });
    return response;
  }
};

export default taskService;
