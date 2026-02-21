import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { toast } from 'react-toastify';

const AppointmentManagement = () => {
    const [appointments, setAppointments] = useState([]);

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            const { data } = await api.get('/admin/appointments');
            setAppointments(data);
        } catch (error) {
            console.error(error);
        }
    };

    const updateStatus = async (id, status) => {
        if (window.confirm(`Are you sure you want to mark this appointment as ${status}?`)) {
            try {
                const { data } = await api.put(`/admin/appointments/${id}`, { status });
                setAppointments(appointments.map(apt => apt._id === id ? data : apt));
                toast.success(`Appointment ${status}`);
            } catch (error) {
                toast.error('Update failed');
            }
        }
    };

    return (
        <div className="admin-container">
            <h2 className="mb-4">Appointment Management</h2>
            <div className="data-table-container">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Patient</th>
                            <th>Doctor</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {appointments.map(apt => (
                            <tr key={apt._id}>
                                <td>{new Date(apt.date).toLocaleDateString()} {apt.time}</td>
                                <td>{apt.patientId?.name || 'Unknown'}</td>
                                <td>{apt.doctorId?.name || 'Unknown'}</td>
                                <td>
                                    <span className={`status-badge status-${apt.status}`}>
                                        {apt.status}
                                    </span>
                                </td>
                                <td>
                                    {apt.status === 'pending' && (
                                        <button className="action-btn btn-delete" onClick={() => updateStatus(apt._id, 'cancelled')}>
                                            Cancel
                                        </button>
                                    )}
                                    {apt.status !== 'cancelled' && apt.status !== 'completed' && (
                                        <button className="action-btn btn-view" onClick={() => updateStatus(apt._id, 'completed')}>
                                            Force Complete
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AppointmentManagement;
