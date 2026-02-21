import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { toast } from 'react-toastify';

const HospitalSettings = () => {
    const [settings, setSettings] = useState({
        hospitalName: '',
        hospitalLogo: '', // URL
        workingHours: '',
        emergencyContact: '',
        commissionPercentage: 10
    });

    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        try {
            const { data } = await api.get('/admin/settings');
            if (data) setSettings(data);
        } catch (error) {
            console.error('Error fetching settings');
        }
    };

    const handleChange = (e) => {
        setSettings({ ...settings, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.put('/admin/settings', settings);
            toast.success('Settings Updated Successfully');
        } catch (error) {
            toast.error('Failed to update settings');
        }
    };

    return (
        <div className="admin-container">
            <h2 className="mb-4">Hospital Settings Control</h2>
            <div className="settings-form">
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Hospital Name</label>
                        <input type="text" name="hospitalName" value={settings.hospitalName} onChange={handleChange} className="form-input" />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Working Hours</label>
                        <input type="text" name="workingHours" value={settings.workingHours} onChange={handleChange} className="form-input" placeholder="e.g. 09:00 AM - 08:00 PM" />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Emergency Contact</label>
                        <input type="text" name="emergencyContact" value={settings.emergencyContact} onChange={handleChange} className="form-input" />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Platform Commission (%)</label>
                        <input type="number" name="commissionPercentage" value={settings.commissionPercentage} onChange={handleChange} className="form-input" />
                    </div>

                    <button type="submit" className="btn btn-primary">Save Changes</button>
                </form>
            </div>
        </div>
    );
};

export default HospitalSettings;
