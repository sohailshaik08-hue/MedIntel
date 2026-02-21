import { useState, useEffect } from 'react';
import api from '../utils/api';
import { toast } from 'react-toastify';

const DoctorProfile = () => {
    const [profile, setProfile] = useState({
        specialization: '',
        experience: '',
        consultationFee: '',
        hospitalName: '',
        availabilitySlots: []
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            // We need an endpoint to get the current doctor's profile specifically
            // The current auth/profile gives user info, but we need doctor profile info.
            // Let's assume we can augment the getUserProfile or create a specific one.
            // For now, let's try reading from the doctor list or a new endpoint.

            // To make it robust, we should probably add a specific endpoint for "my-doctor-profile"
            // But let's check if the user object has it first or if we can fetch it.

            // Actually, let's just create a quick way to fetch it by getting all doctors and filtering (inefficient but works for now)
            // Or better, update backend to support GET /api/doctors/profile/me

            // Assuming we added GET /api/doctors/profile/me logic or similar.
            // Let's rely on the update endpoint returning the current state if we send empty? No.

            // Let's stick to the current plan: 
            // 1. Fetch User Profile
            // 2. Fetch Doctor Profile Data (we need to add this endpoint to be clean)

            // To save time, I will just add the endpoint in the next step.
            const { data } = await api.get('/doctors/profile/me');
            setProfile(data);
            setLoading(false);
        } catch (error) {
            // If 404, maybe profile doesn't exist fully yet
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setProfile({ ...profile, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.put('/doctors/profile', profile);
            toast.success('Profile Updated Successfully');
        } catch (error) {
            toast.error('Failed to update profile');
        }
    };

    if (loading) return <div>Loading Profile...</div>;

    return (
        <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Update Doctor Profile</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label className="form-label">Specialization</label>
                    <input
                        name="specialization"
                        value={profile.specialization}
                        onChange={handleChange}
                        className="form-input"
                        placeholder="e.g. Cardiologist"
                    />
                </div>
                <div className="form-group">
                    <label className="form-label">Hospital Name</label>
                    <input
                        name="hospitalName"
                        value={profile.hospitalName}
                        onChange={handleChange}
                        className="form-input"
                    />
                </div>
                <div className="form-group">
                    <label className="form-label">Years of Experience</label>
                    <input
                        name="experience"
                        type="number"
                        value={profile.experience}
                        onChange={handleChange}
                        className="form-input"
                    />
                </div>
                <div className="form-group">
                    <label className="form-label">Consultation Fee (₹)</label>
                    <input
                        name="consultationFee"
                        type="number"
                        value={profile.consultationFee}
                        onChange={handleChange}
                        className="form-input"
                    />
                </div>
                <button type="submit" className="btn btn-primary">Save Changes</button>
            </form>
        </div>
    );
};

export default DoctorProfile;
