import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { FaUserMd, FaCalendarCheck, FaFileMedical, FaUser } from 'react-icons/fa';
import api from '../utils/api';

const Dashboard = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState({
        appointments: 0,
        patients: 0,
        pending: 0,
        doctors: 0
    });

    useEffect(() => {
        // Mock stats based on role
        if (user) {
            // In a real app, fetch from an analytics endpoint
            if (user.role === 'admin') {
                setStats({ appointments: 120, patients: 450, doctors: 32, pending: 15 });
            } else if (user.role === 'doctor') {
                setStats({ appointments: 24, patients: 18, pending: 4, earnings: '₹1200' });
            } else {
                setStats({ appointments: 3, pending: 1, history: 12 });
            }
        }
    }, [user]);

    const PatientDashboard = () => {
        const [recentAppointments, setRecentAppointments] = useState([]);

        useEffect(() => {
            fetchRecentAppointments();
        }, []);

        const fetchRecentAppointments = async () => {
            try {
                const { data } = await api.get('/appointments');
                // Just take the top 5 for the dashboard
                setRecentAppointments(data.slice(0, 5));
            } catch (error) {
                console.error("Failed to fetch appointments", error);
            }
        };

        return (
            <>
                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon"><FaCalendarCheck /></div>
                        <div>
                            <h3>{recentAppointments.length}</h3>
                            <p>Upcoming Appointments</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon"><FaFileMedical /></div>
                        <div>
                            <h3>{stats.history}</h3>
                            <p>Medical Records</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon"><FaUserMd /></div>
                        <div>
                            <h3>Find</h3>
                            <p>Book New Doctor</p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="card-header">
                        <h3>Recent Appointments</h3>
                        <button className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>View All</button>
                    </div>
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Doctor</th>
                                <th>Date</th>
                                <th>Time</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentAppointments.length === 0 ? (
                                <tr><td colSpan="4" style={{ textAlign: "center", padding: "1rem" }}>No recent appointments</td></tr>
                            ) : (
                                recentAppointments.map((apt) => (
                                    <tr key={apt._id}>
                                        <td>Dr. {apt.doctorId?.name}</td>
                                        <td>{new Date(apt.date).toLocaleDateString()}</td>
                                        <td>{apt.time}</td>
                                        <td>
                                            <span className={`badge ${apt.status === 'approved' ? 'badge-success' :
                                                apt.status === 'pending' ? 'badge-warning' :
                                                    apt.status === 'rejected' ? 'badge-danger' : 'badge-info'
                                                }`}>
                                                {apt.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </>
        );
    };

    const DoctorDashboard = () => {
        const [doctorStats, setDoctorStats] = useState({
            appointments: 0,
            patients: 0,
            pending: 0,
            earnings: 0
        });

        useEffect(() => {
            fetchDoctorStats();
        }, []);

        const fetchDoctorStats = async () => {
            try {
                const { data } = await api.get('/doctors/stats');
                setDoctorStats(data);
            } catch (error) {
                console.error("Failed to fetch doctor stats", error);
            }
        };

        return (
            <>
                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon"><FaCalendarCheck /></div>
                        <div>
                            <h3>{doctorStats.appointments}</h3>
                            <p>Total Appointments</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon"><FaUser /></div>
                        <div>
                            <h3>{doctorStats.patients}</h3>
                            <p>Unique Patients</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon"><FaFileMedical /></div>
                        <div>
                            <h3>{doctorStats.pending}</h3>
                            <p>Pending Requests</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon" style={{ color: 'green', background: '#d4edda' }}>₹</div>
                        <div>
                            <h3>{doctorStats.earnings}</h3>
                            <p>Total Earnings</p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="card-header">
                        <h3>Today's Schedule</h3>
                    </div>
                    {/* Schedule table content omitted for brevity, can be enhanced similarly */}
                    <p style={{ padding: '1rem', color: '#666' }}>Go to "Appointments" tab to manage schedule.</p>
                </div>
            </>
        );
    };

    const AdminDashboard = () => {
        const [adminStats, setAdminStats] = useState({
            doctors: 0,
            patients: 0,
            appointments: 0,
            recentUsers: []
        });

        useEffect(() => {
            fetchAdminStats();
        }, []);

        const fetchAdminStats = async () => {
            try {
                const { data } = await api.get('/auth/stats');
                setAdminStats(data);
            } catch (error) {
                console.error("Failed to fetch admin stats", error);
            }
        };

        return (
            <>
                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon"><FaUserMd /></div>
                        <div>
                            <h3>{adminStats.doctors}</h3>
                            <p>Total Doctors</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon"><FaUser /></div>
                        <div>
                            <h3>{adminStats.patients}</h3>
                            <p>Total Patients</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon"><FaCalendarCheck /></div>
                        <div>
                            <h3>{adminStats.appointments}</h3>
                            <p>Appointments</p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="card-header">
                        <h3>Recent Registrations</h3>
                    </div>
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Role</th>
                                <th>Date Joined</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {adminStats.recentUsers.length === 0 ? (
                                <tr><td colSpan="4" style={{ textAlign: "center", padding: "1rem" }}>No users found</td></tr>
                            ) : (
                                adminStats.recentUsers.map(u => (
                                    <tr key={u._id}>
                                        <td>{u.name}</td>
                                        <td style={{ textTransform: 'capitalize' }}>{u.role}</td>
                                        <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                                        <td><span className="badge badge-success">Active</span></td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </>
        );
    };

    return (
        <div style={{ padding: '0' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Dashboard</h2>
            {user?.role === 'patient' && <PatientDashboard />}
            {user?.role === 'doctor' && <DoctorDashboard />}
            {user?.role === 'admin' && <AdminDashboard />}
        </div>
    );
};

export default Dashboard;
