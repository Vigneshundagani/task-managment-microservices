import React, { useEffect, useState } from 'react';
import { fetchAllTasks, fetchAllUsers, createTask } from '../services/api';
import Loader from '../components/Loader';

const AdminDashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [assignedUserId, setAssignedUserId] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [tasksRes, usersRes] = await Promise.all([fetchAllTasks(), fetchAllUsers()]);
      setTasks(tasksRes.data);
      // Filter out only employees for task assignment
      setUsers(usersRes.data.filter(u => u.role === 'Employee'));
    } catch (err) {
      setError('Failed to load data from the server.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!title || !assignedUserId) {
        alert('Please fill required fields.');
        return;
    }
    try {
      setLoading(true);
      await createTask({
        title,
        description,
        status: 'Pending',
        assignedUserId: parseInt(assignedUserId)
      });
      setTitle('');
      setDescription('');
      setAssignedUserId('');
      alert('Task created successfully!');
      loadData();
    } catch (err) {
      alert('Failed to create task.');
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Pending': return <span className="badge badge-pending">Pending</span>;
      case 'In Progress': return <span className="badge badge-progress">In Progress</span>;
      case 'Completed': return <span className="badge badge-completed">Completed</span>;
      default: return <span className="badge">{status}</span>;
    }
  };

  if (loading && tasks.length === 0) return <Loader />;

  return (
    <div>
      <h2 style={{ marginBottom: '2rem' }}>Admin Dashboard</h2>
      {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        
        {/* Create Task Form Module */}
        <div className="card">
          <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary-color)' }}>Assign New Task</h3>
          <form onSubmit={handleCreateTask}>
            <div className="form-group">
              <label className="form-label">Task Title *</label>
              <input type="text" className="form-control" value={title} onChange={e => setTitle(e.target.value)} required />
            </div>
            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea className="form-control" rows="3" value={description} onChange={e => setDescription(e.target.value)}></textarea>
            </div>
            <div className="form-group">
              <label className="form-label">Assign To Employee *</label>
              <select className="form-control" value={assignedUserId} onChange={e => setAssignedUserId(e.target.value)} required>
                <option value="">Select Employee...</option>
                {users.map(u => (
                  <option key={u.id} value={u.id}>{u.username} ({u.email})</option>
                ))}
              </select>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
              Create Task
            </button>
          </form>
        </div>

        {/* Task Management Module */}
        <div className="card">
          <h3 style={{ marginBottom: '1.5rem' }}>All System Tasks</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Status</th>
                  <th>Employee ID</th>
                </tr>
              </thead>
              <tbody>
                {tasks.length === 0 ? (
                    <tr><td colSpan="4" style={{ textAlign: 'center', padding: '2rem' }}>No tasks found in the system.</td></tr>
                ) : (
                    tasks.map(task => (
                    <tr key={task.id}>
                        <td>#{task.id}</td>
                        <td>{task.title}</td>
                        <td>{getStatusBadge(task.status)}</td>
                        <td>Emp-{task.assignedUserId}</td>
                    </tr>
                    ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
