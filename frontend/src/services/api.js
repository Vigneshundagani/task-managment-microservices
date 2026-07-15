import axios from 'axios';

// API Gateway URL
const API_URL = 'http://localhost:8080/api';

export const login = async (username, password) => {
    return await axios.post(`${API_URL}/users/login`, { username, password });
};

export const fetchAllUsers = async () => {
    return await axios.get(`${API_URL}/users`);
};

export const fetchAllTasks = async () => {
    return await axios.get(`${API_URL}/tasks`);
};

export const fetchTasksByUser = async (userId) => {
    return await axios.get(`${API_URL}/tasks/user/${userId}`);
};

export const createTask = async (taskData) => {
    return await axios.post(`${API_URL}/tasks`, taskData);
};

export const updateTaskStatus = async (taskId, status) => {
    // Axios requires the string to be sent with headers for plain text or as an object
    return await axios.patch(`${API_URL}/tasks/${taskId}/status`, status, {
        headers: {
            'Content-Type': 'text/plain'
        }
    });
};
