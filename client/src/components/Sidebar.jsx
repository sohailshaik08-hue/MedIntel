import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaUserMd, FaUsers, FaCalendarAlt, FaSignOutAlt, FaChartLine, FaBrain, FaHeartbeat, FaRobot } from 'react-icons/fa';

const Sidebar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    return (
        <div className="sidebar">
            <div className="sidebar-logo">
                <FaUserMd /> Medicare
            </div>

            <div className="sidebar-nav">
                <div className="nav-item active" onClick={() => navigate('/dashboard')}>
                    <FaChartLine /> Dashboard
                </div>

                {user?.role === 'patient' && (
                    <>
                        <div className="nav-item" onClick={() => navigate('/appointments')}>
                            <FaCalendarAlt /> My Appointments
                        </div>
                        <div className="nav-item" onClick={() => navigate('/ai-diagnosis')}>
                            <FaBrain /> AI Diagnosis
                        </div>
                        <div className="nav-item" onClick={() => navigate('/doctors')}>
                            <FaUserMd /> Find Doctors
                        </div>
                    </>
                )}

                {user?.role === 'doctor' && (
                    <>
                        <div className="nav-item" onClick={() => navigate('/my-patients')}>
                            <FaCalendarAlt /> Appointments
                        </div>
                        <div className="nav-item" onClick={() => navigate('/risk-prediction')}>
                            <FaHeartbeat /> Patient Risk AI
                        </div>
                        <div className="nav-item" onClick={() => navigate('/assistant')}>
                            <FaRobot /> Smart Assistant
                        </div>
                        <div className="nav-item" onClick={() => navigate('/doctor-profile')}>
                            <FaUserMd /> My Profile
                        </div>
                    </>
                )}

                {user?.role === 'admin' && (
                    <>
                        <div className="nav-item" onClick={() => navigate('/admin/dashboard')}>
                            <FaChartLine /> Analytics
                        </div>
                        <div className="nav-item" onClick={() => navigate('/admin/users')}>
                            <FaUsers /> User Management
                        </div>
                        <div className="nav-item" onClick={() => navigate('/admin/appointments')}>
                            <FaCalendarAlt /> All Appointments
                        </div>
                        <div className="nav-item" onClick={() => navigate('/admin/settings')}>
                            <FaSignOutAlt style={{ transform: 'rotate(90deg)' }} /> Hospital Settings
                        </div>
                    </>
                )}
            </div>

            <div style={{ marginTop: 'auto' }}>
                <div className="nav-item" onClick={logout} style={{ color: 'var(--danger)' }}>
                    <FaSignOutAlt /> Logout
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
