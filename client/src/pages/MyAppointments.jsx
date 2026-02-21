import { useState, useEffect } from 'react';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { FaFileDownload, FaEye } from 'react-icons/fa';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

const MyAppointments = () => {
    const [appointments, setAppointments] = useState([]);
    const [selectedPrescription, setSelectedPrescription] = useState(null);

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            const { data } = await api.get('/appointments');
            setAppointments(data);
        } catch (error) {
            toast.error('Failed to fetch appointments');
        }
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'approved': return 'badge-success';
            case 'pending': return 'badge-warning';
            case 'rejected': return 'badge-danger';
            case 'completed': return 'badge-info';
            default: return 'badge-secondary';
        }
    };

    const downloadPDF = (apt) => {
        const doc = new jsPDF();

        // Header
        doc.setFontSize(20);
        doc.setTextColor(0, 123, 255);
        doc.text("Medicare Hospital Prescription", 105, 20, null, null, "center");

        doc.setFontSize(12);
        doc.setTextColor(0, 0, 0);
        doc.text(`Doctor: Dr. ${apt.doctorId.name}`, 14, 40);
        doc.text(`Patient: ${apt.patientId ? apt.patientId.name : 'Patient'}`, 14, 50); // Handle populated user if logged in as patient
        // Since we are patient viewing our own, we know our name, but let's be generic
        doc.text(`Date: ${new Date(apt.date).toLocaleDateString()}`, 14, 60);

        doc.setFontSize(14);
        doc.text("Medicines:", 14, 80);

        if (apt.prescription && Array.isArray(apt.prescription)) {
            const tableColumn = ["Medicine Name", "Dosage", "Frequency", "Duration"];
            const tableRows = [];

            apt.prescription.forEach(med => {
                const medData = [
                    String(med.name),
                    String(med.dosage),
                    String(med.frequency),
                    String(med.duration)
                ];
                tableRows.push(medData);
            });

            doc.autoTable({
                head: [tableColumn],
                body: tableRows,
                startY: 85,
            });
        }

        doc.save(`Prescription_${new Date().toISOString().slice(0, 10)}.pdf`);
    };

    return (
        <div>
            <h2 style={{ marginBottom: '1.5rem' }}>My Appointments</h2>
            <div className="card">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Doctor</th>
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
                                <td colSpan="6" style={{ textAlign: 'center', padding: '2rem' }}>No appointments found.</td>
                            </tr>
                        ) : (
                            appointments.map((apt) => (
                                <tr key={apt._id}>
                                    <td>
                                        <div style={{ fontWeight: 500 }}>Dr. {apt.doctorId?.name}</div>
                                        <small style={{ color: 'var(--secondary)' }}>{apt.doctorId?.email}</small>
                                    </td>
                                    <td>{new Date(apt.date).toLocaleDateString()}</td>
                                    <td>{apt.time}</td>
                                    <td>{apt.symptoms}</td>
                                    <td>
                                        <span className={`badge ${getStatusBadge(apt.status)}`}>
                                            {apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}
                                        </span>
                                    </td>
                                    <td>
                                        {apt.status === 'completed' && apt.prescription && apt.prescription.length > 0 && (
                                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                <button
                                                    className="btn btn-primary"
                                                    style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}
                                                    onClick={() => setSelectedPrescription(apt)}
                                                >
                                                    <FaEye /> View
                                                </button>
                                                <button
                                                    className="btn"
                                                    style={{ background: 'var(--success)', color: 'white', padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}
                                                    onClick={() => downloadPDF(apt)}
                                                >
                                                    <FaFileDownload /> PDF
                                                </button>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {selectedPrescription && (
                <div className="modal-overlay" onClick={() => setSelectedPrescription(null)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <h3>Prescription Details</h3>
                        <p style={{ marginBottom: '1rem' }}><strong>Doctor:</strong> Dr. {selectedPrescription.doctorId?.name}</p>

                        <table className="table" style={{ marginTop: '1rem' }}>
                            <thead>
                                <tr>
                                    <th>Medicine</th>
                                    <th>Dosage</th>
                                    <th>Freq</th>
                                    <th>Days</th>
                                </tr>
                            </thead>
                            <tbody>
                                {selectedPrescription.prescription.map((med, i) => (
                                    <tr key={i}>
                                        <td>{med.name}</td>
                                        <td>{med.dosage}</td>
                                        <td>{med.frequency}</td>
                                        <td>{med.duration}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <div style={{ marginTop: '1.5rem', textAlign: 'right' }}>
                            <button className="btn btn-primary" onClick={() => setSelectedPrescription(null)}>Close</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MyAppointments;
