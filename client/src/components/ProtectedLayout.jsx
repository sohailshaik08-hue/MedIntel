import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Sidebar from './Sidebar';

import SOSButton from './SOSButton';

const ProtectedLayout = () => {
    const { user, loading } = useAuth();

    if (loading) return <div>Loading...</div>;

    return user ? (
        <div className="main-layout">
            <Sidebar />
            <div className="content">
                <div className="container">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                        {/* Top bar placeholder */}
                        <div style={{ fontWeight: 'bold' }}>Welcome, {user.name} <span style={{ fontSize: '0.8em', color: '#666' }}>({user.role})</span></div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#ccc' }}></div>
                        </div>
                    </div>
                    <Outlet />
                </div>
            </div>
            {/* Emergency SOS Button for Patients */}
            {user.role === 'patient' && <SOSButton />}
        </div>
    ) : <Navigate to="/login" />;
};

export default ProtectedLayout;
