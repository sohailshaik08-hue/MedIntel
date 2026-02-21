import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { toast } from 'react-toastify';
import { FaTrash, FaCheck, FaTimes, FaUserLock } from 'react-icons/fa';

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const { data } = await api.get('/admin/users');
            setUsers(data);
        } catch (error) {
            toast.error('Failed to fetch users');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                await api.delete(`/admin/users/${id}`);
                setUsers(users.filter(user => user._id !== id));
                toast.success('User deleted');
            } catch (error) {
                toast.error('Failed to delete user');
            }
        }
    };

    // Placeholder functions for approve/suspend (backend logic to be expanded if needed)
    const handleStatusChange = (id, status) => {
        toast.info(`Status change to ${status} logic to be implemented on backend`);
    };

    const filteredUsers = filter === 'all' ? users : users.filter(u => u.role === filter);

    return (
        <div className="admin-container">
            <h2 className="mb-4">User Management</h2>

            <div className="card mb-4" style={{ padding: '1rem', display: 'flex', gap: '1rem' }}>
                <button className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-light'}`} onClick={() => setFilter('all')}>All Users</button>
                <button className={`btn ${filter === 'patient' ? 'btn-primary' : 'btn-light'}`} onClick={() => setFilter('patient')}>Patients</button>
                <button className={`btn ${filter === 'doctor' ? 'btn-primary' : 'btn-light'}`} onClick={() => setFilter('doctor')}>Doctors</button>
            </div>

            <div className="data-table-container">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Joined</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredUsers.map(user => (
                            <tr key={user._id}>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>
                                    <span className={`status-badge ${user.role === 'doctor' ? 'status-completed' : 'status-pending'}`}>
                                        {user.role}
                                    </span>
                                </td>
                                <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                                <td>
                                    <button className="action-btn btn-delete" onClick={() => handleDelete(user._id)} title="Delete User">
                                        <FaTrash />
                                    </button>
                                    {/* Additional actions can be added here */}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UserManagement;
