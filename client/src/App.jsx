import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import FindDoctors from './pages/FindDoctors';
import MyAppointments from './pages/MyAppointments';
import AIDiagnosis from './pages/AIDiagnosis';
import DoctorProfile from './pages/DoctorProfile';
import MyPatients from './pages/MyPatients';
import DoctorRiskPrediction from './pages/DoctorRiskPrediction';
import DoctorAssistant from './pages/DoctorAssistant';
import AdminDashboard from './pages/admin/AdminDashboard';
import UserManagement from './pages/admin/UserManagement';
import AppointmentManagement from './pages/admin/AppointmentManagement';
import HospitalSettings from './pages/admin/HospitalSettings';
import ProtectedLayout from './components/ProtectedLayout';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route element={<ProtectedLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/doctors" element={<FindDoctors />} />
            <Route path="/appointments" element={<MyAppointments />} />
            <Route path="/ai-diagnosis" element={<AIDiagnosis />} />
            <Route path="/doctor-profile" element={<DoctorProfile />} />
            <Route path="/my-patients" element={<MyPatients />} />
            <Route path="/risk-prediction" element={<DoctorRiskPrediction />} />
            <Route path="/assistant" element={<DoctorAssistant />} />

            {/* Admin Routes */}
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<UserManagement />} />
            <Route path="/admin/appointments" element={<AppointmentManagement />} />
            <Route path="/admin/settings" element={<HospitalSettings />} />

            <Route path="/" element={<Navigate to="/dashboard" />} />
          </Route>
        </Routes>
      </Router>
      <ToastContainer />
    </AuthProvider>
  );
}

export default App;
