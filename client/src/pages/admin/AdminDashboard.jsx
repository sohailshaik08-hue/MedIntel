import { useState, useEffect } from 'react';
import api from '../../utils/api';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    PointElement
} from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';
import { FaUsers, FaUserMd, FaCalendarCheck, FaMoneyBillWave } from 'react-icons/fa';
import '../../admin.css';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    LineElement,
    PointElement,
    Title,
    Tooltip,
    Legend
);

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        patients: 0,
        doctors: 0,
        appointments: 0,
        revenue: 0
    });
    const [analytics, setAnalytics] = useState({
        monthlyAppointments: [],
        revenueTrend: []
    });

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const statsRes = await api.get('/admin/stats');
            const analyticsRes = await api.get('/admin/analytics');
            setStats(statsRes.data);
            setAnalytics(analyticsRes.data);
        } catch (error) {
            console.error("Error fetching admin stats", error);
        }
    };

    const barData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
        datasets: [
            {
                label: 'Monthly Appointments',
                data: analytics.monthlyAppointments.length ? analytics.monthlyAppointments : [0, 0, 0, 0, 0, 0, 0],
                backgroundColor: 'rgba(54, 162, 235, 0.6)',
            },
        ],
    };

    const lineData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
        datasets: [
            {
                label: 'Revenue Trend',
                data: analytics.revenueTrend.length ? analytics.revenueTrend : [0, 0, 0, 0, 0, 0, 0],
                borderColor: 'rgb(75, 192, 192)',
                tension: 0.1,
            },
        ],
    };

    return (
        <div className="admin-container">
            <div className="admin-header">
                <h2>Admin Dashboard</h2>
                <div className="date-picker">Today: {new Date().toLocaleDateString()}</div>
            </div>

            {/* Stats Cards */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon"><FaUsers /></div>
                    <div>
                        <h3>{stats.patients}</h3>
                        <p>Total Patients</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon" style={{ background: '#e8f5e9', color: '#2e7d32' }}>
                        <FaUserMd />
                    </div>
                    <div>
                        <h3>{stats.doctors}</h3>
                        <p>Active Doctors</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon" style={{ background: '#fff3e0', color: '#ef6c00' }}>
                        <FaCalendarCheck />
                    </div>
                    <div>
                        <h3>{stats.appointments}</h3>
                        <p>Total Appointments</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon" style={{ background: '#f3e5f5', color: '#7b1fa2' }}>
                        <FaMoneyBillWave />
                    </div>
                    <div>
                        <h3>₹{stats.revenue}</h3>
                        <p>Total Revenue</p>
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <div className="chart-container">
                    <h3>Appointment Analytics</h3>
                    <Bar data={barData} />
                </div>
                <div className="chart-container">
                    <h3>Revenue Growth</h3>
                    <Line data={lineData} />
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
