import { useState, useEffect } from 'react';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { FaUserMd, FaMapMarkerAlt, FaStar, FaCalendarAlt } from 'react-icons/fa';

const FindDoctors = () => {
    const [doctors, setDoctors] = useState([]);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [bookingDetails, setBookingDetails] = useState({
        date: '',
        time: '',
        symptoms: ''
    });

    useEffect(() => {
        fetchDoctors();
    }, []);

    const fetchDoctors = async () => {
        try {
            const { data } = await api.get('/doctors');
            setDoctors(data);
        } catch (error) {
            toast.error('Failed to fetch doctors');
        }
    };

    const handleBook = async (e) => {
        e.preventDefault();
        try {
            await api.post('/appointments', {
                doctorId: selectedDoctor.userId._id, // Assuming structure from populate
                date: bookingDetails.date,
                time: bookingDetails.time,
                symptoms: bookingDetails.symptoms
            });
            toast.success('Appointment booked successfully!');
            setSelectedDoctor(null);
            setBookingDetails({ date: '', time: '', symptoms: '' });
        } catch (error) {
            toast.error(error.response?.data?.message || 'Booking failed');
        }
    };

    return (
        <div>
            <h2 style={{ marginBottom: '1.5rem' }}>Find a Specialist</h2>

            <div className="stats-grid">
                {doctors.map((doc) => (
                    <div key={doc._id} className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            <div style={{
                                width: '64px', height: '64px', borderRadius: '50%', background: '#e6f0ff',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', color: 'var(--primary)'
                            }}>
                                <FaUserMd />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.1rem' }}>Dr. {doc.userId.name}</h3>
                                <p style={{ color: 'var(--secondary)', fontSize: '0.9rem' }}>{doc.specialization}</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <FaMapMarkerAlt style={{ color: 'var(--secondary)' }} /> {doc.hospitalName}
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <FaStar style={{ color: 'var(--warning)' }} /> {doc.experience} Years Exp.
                            </div>
                            <div style={{ fontWeight: 600, color: 'var(--success)' }}>
                                Fee: ₹{doc.consultationFee}
                            </div>
                        </div>

                        <button
                            className="btn btn-primary"
                            style={{ marginTop: 'auto' }}
                            onClick={() => setSelectedDoctor(doc)}
                        >
                            Book Appointment
                        </button>
                    </div>
                ))}
            </div>

            {selectedDoctor && (
                <div className="modal-overlay" onClick={() => setSelectedDoctor(null)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <h3>Book Appointment with Dr. {selectedDoctor.userId.name}</h3>
                        <form onSubmit={handleBook} style={{ marginTop: '1.5rem' }}>
                            <div className="form-group">
                                <label className="form-label">Date</label>
                                <input
                                    type="date"
                                    className="form-input"
                                    required
                                    min={new Date().toISOString().split('T')[0]}
                                    value={bookingDetails.date}
                                    onChange={(e) => setBookingDetails({ ...bookingDetails, date: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Time</label>
                                <input
                                    type="time"
                                    className="form-input"
                                    required
                                    value={bookingDetails.time}
                                    onChange={(e) => setBookingDetails({ ...bookingDetails, time: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Symptoms</label>
                                <textarea
                                    className="form-input"
                                    rows="3"
                                    required
                                    value={bookingDetails.symptoms}
                                    onChange={(e) => setBookingDetails({ ...bookingDetails, symptoms: e.target.value })}
                                ></textarea>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                                <button type="submit" className="btn btn-primary">Confirm Booking</button>
                                <button type="button" className="btn" style={{ background: '#eee' }} onClick={() => setSelectedDoctor(null)}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default FindDoctors;
