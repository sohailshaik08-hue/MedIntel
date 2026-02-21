import { useState, useEffect } from 'react';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { FaPlus, FaTrash, FaMicrophone, FaStopCircle } from 'react-icons/fa';
import useSpeechToText from '../hooks/useSpeechToText';

const MyPatients = () => {
    const [appointments, setAppointments] = useState([]);
    const [selectedApt, setSelectedApt] = useState(null);
    const [prescription, setPrescription] = useState([
        { name: '', dosage: '', frequency: '', duration: '' }
    ]);
    const { isListening, transcript, startListening, stopListening, resetTranscript } = useSpeechToText();
    const [activeVoiceIndex, setActiveVoiceIndex] = useState(null);

    // Auto-fill active input with voice transcript
    useEffect(() => {
        if (isListening && transcript && activeVoiceIndex !== null) {
            const newPrescription = [...prescription];
            // Simple heuristic: we are filling the name for now
            newPrescription[activeVoiceIndex].name = transcript;
            setPrescription(newPrescription);
        }
    }, [transcript, isListening, activeVoiceIndex]);

    useEffect(() => {
        fetchPatients();
    }, []);

    const fetchPatients = async () => {
        try {
            const { data } = await api.get('/appointments');
            setAppointments(data);
        } catch (error) {
            toast.error('Failed to fetch patients');
        }
    };

    const updateStatus = async (id, status) => {
        try {
            await api.put(`/appointments/${id}`, { status });
            toast.success(`Appointment ${status}`);
            fetchPatients();
        } catch (error) {
            toast.error('Failed to update status');
        }
    };

    const handlePrescriptionChange = (index, field, value) => {
        const newPrescription = [...prescription];
        newPrescription[index][field] = value;
        setPrescription(newPrescription);
    };

    const toggleVoice = (index) => {
        if (isListening && activeVoiceIndex === index) {
            stopListening();
            setActiveVoiceIndex(null);
        } else {
            setActiveVoiceIndex(index);
            resetTranscript();
            startListening();
            toast.info("Listening... Speak medicine name");
        }
    };

    const addMedicine = () => {
        setPrescription([...prescription, { name: '', dosage: '', frequency: '', duration: '' }]);
    };

    const removeMedicine = (index) => {
        const newPrescription = prescription.filter((_, i) => i !== index);
        setPrescription(newPrescription);
    };

    const submitPrescription = async (e) => {
        e.preventDefault();
        try {
            await api.put(`/appointments/${selectedApt._id}`, {
                prescription,
                status: 'completed'
            });
            toast.success('Prescription sent successfully!');
            setSelectedApt(null);
            setPrescription([{ name: '', dosage: '', frequency: '', duration: '' }]);
            fetchPatients();
        } catch (error) {
            toast.error('Failed to send prescription');
        }
    };

    return (
        <div>
            <h2 style={{ marginBottom: '1.5rem' }}>Patient Appointments</h2>
            <div className="card">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Patient Name</th>
                            <th>Date</th>
                            <th>Time</th>
                            <th>Symptoms</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {appointments.length === 0 ? (
                            <tr>
                                <td colSpan="6" style={{ textAlign: 'center', padding: '2rem' }}>No appointments yet.</td>
                            </tr>
                        ) : (
                            appointments.map((apt) => (
                                <tr key={apt._id}>
                                    <td>
                                        <div style={{ fontWeight: 500 }}>{apt.patientId?.name}</div>
                                        <small style={{ color: 'var(--secondary)' }}>{apt.patientId?.email}</small>
                                    </td>
                                    <td>{new Date(apt.date).toLocaleDateString()}</td>
                                    <td>{apt.time}</td>
                                    <td>{apt.symptoms}</td>
                                    <td>
                                        <span className={`badge ${apt.status === 'approved' ? 'badge-success' :
                                            apt.status === 'rejected' ? 'badge-danger' :
                                                apt.status === 'completed' ? 'badge-info' : 'badge-warning'
                                            }`}>
                                            {apt.status}
                                        </span>
                                    </td>
                                    <td>
                                        {apt.status === 'pending' && (
                                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                <button
                                                    className="btn"
                                                    style={{ background: 'var(--success)', color: 'white', padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}
                                                    onClick={() => updateStatus(apt._id, 'approved')}
                                                >
                                                    Approve
                                                </button>
                                                <button
                                                    className="btn"
                                                    style={{ background: 'var(--danger)', color: 'white', padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}
                                                    onClick={() => updateStatus(apt._id, 'rejected')}
                                                >
                                                    Reject
                                                </button>
                                            </div>
                                        )}
                                        {apt.status === 'approved' && (
                                            <button
                                                className="btn btn-primary"
                                                style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}
                                                onClick={() => setSelectedApt(apt)}
                                            >
                                                Prescribe
                                            </button>
                                        )}
                                        {apt.status === 'completed' && (
                                            <span style={{ fontSize: '0.8rem', color: 'var(--success)' }}>Prescribed</span>
                                        )}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {selectedApt && (
                <div className="modal-overlay" onClick={() => setSelectedApt(null)}>
                    <div className="modal-content" style={{ maxWidth: '800px' }} onClick={e => e.stopPropagation()}>
                        <h3>Write Prescription for {selectedApt.patientId?.name}</h3>
                        <p style={{ marginBottom: '1rem', color: '#666' }}>Symptoms: {selectedApt.symptoms}</p>

                        <form onSubmit={submitPrescription}>
                            {prescription.map((med, index) => (
                                <div key={index} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>

                                    <div className="form-group" style={{ marginBottom: 0, flex: 2, minWidth: '200px' }}>
                                        <label className="form-label" style={{ fontSize: '0.8rem' }}>Medicine Name</label>
                                        <div style={{ position: 'relative' }}>
                                            <input
                                                className="form-input"
                                                value={med.name}
                                                onChange={(e) => handlePrescriptionChange(index, 'name', e.target.value)}
                                                placeholder={isListening && activeVoiceIndex === index ? "Listening..." : "Name"}
                                                // Keep focus or handle blur might be tricky but simple is fine
                                                required
                                            />
                                            <button
                                                type="button"
                                                onClick={() => toggleVoice(index)}
                                                style={{
                                                    position: 'absolute',
                                                    right: '5px',
                                                    top: '50%',
                                                    transform: 'translateY(-50%)',
                                                    background: 'none',
                                                    border: 'none',
                                                    color: isListening && activeVoiceIndex === index ? 'red' : '#666',
                                                    cursor: 'pointer'
                                                }}
                                                title="Voice Input"
                                            >
                                                {isListening && activeVoiceIndex === index ? <FaStopCircle /> : <FaMicrophone />}
                                            </button>
                                        </div>
                                    </div>
                                    <div className="form-group" style={{ marginBottom: 0, flex: 1 }}>
                                        <label className="form-label" style={{ fontSize: '0.8rem' }}>Dosage</label>
                                        <input
                                            className="form-input"
                                            value={med.dosage}
                                            placeholder="500mg"
                                            onChange={(e) => handlePrescriptionChange(index, 'dosage', e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="form-group" style={{ marginBottom: 0, flex: 1 }}>
                                        <label className="form-label" style={{ fontSize: '0.8rem' }}>Frequency</label>
                                        <input
                                            className="form-input"
                                            value={med.frequency}
                                            placeholder="1-0-1"
                                            onChange={(e) => handlePrescriptionChange(index, 'frequency', e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="form-group" style={{ marginBottom: 0, flex: 1 }}>
                                        <label className="form-label" style={{ fontSize: '0.8rem' }}>Duration</label>
                                        <input
                                            className="form-input"
                                            value={med.duration}
                                            placeholder="5 days"
                                            onChange={(e) => handlePrescriptionChange(index, 'duration', e.target.value)}
                                            required
                                        />
                                    </div>
                                    <button
                                        type="button"
                                        className="btn"
                                        style={{ color: 'var(--danger)', padding: '0.8rem', height: '100%' }}
                                        onClick={() => removeMedicine(index)}
                                    >
                                        <FaTrash />
                                    </button>
                                </div>
                            ))}

                            <button
                                type="button"
                                className="btn"
                                style={{ background: '#e6f0ff', color: 'var(--primary)', marginTop: '0.5rem', width: '100%' }}
                                onClick={addMedicine}
                            >
                                <FaPlus /> Add Medicine
                            </button>

                            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                                <button type="submit" className="btn btn-primary">Send Prescription</button>
                                <button type="button" className="btn" style={{ background: '#eee' }} onClick={() => setSelectedApt(null)}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MyPatients;
