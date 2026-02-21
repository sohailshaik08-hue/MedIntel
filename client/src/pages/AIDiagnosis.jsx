import { useState } from 'react';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { FaUserMd, FaBrain, FaCheck } from 'react-icons/fa';

const SYMPTOM_DATA = {
    "Head": ["Headache", "Dizziness", "Migraine", "Vision Problems", "Sinus Pain"],
    "Chest": ["Chest Pain", "Shortness of Breath", "Heart Palpitations", "Cough", "Wheezing"],
    "Stomach": ["Stomach Ache", "Nausea", "Vomiting", "Diarrhea", "Acid Reflux", "Constipation"],
    "Skin": ["Rash", "Itching", "Redness", "Swelling", "Acne", "Dry Skin"],
    "Limbs": ["Joint Pain", "Muscle Weakness", "Numbness", "Tremors", "Swelling"],
    "General": ["Fever", "Fatigue", "Cold Sweats", "Weight Loss", "Insomnia"]
};

const AIDiagnosis = () => {
    const [selectedPart, setSelectedPart] = useState("Head");
    const [selectedSymptoms, setSelectedSymptoms] = useState([]);
    const [formData, setFormData] = useState({
        age: '',
        gender: 'male',
        medicalHistory: ''
    });
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const toggleSymptom = (symptom) => {
        if (selectedSymptoms.includes(symptom)) {
            setSelectedSymptoms(selectedSymptoms.filter(s => s !== symptom));
        } else {
            setSelectedSymptoms([...selectedSymptoms, symptom]);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (selectedSymptoms.length === 0) {
            toast.error("Please select at least one symptom.");
            return;
        }

        setLoading(true);
        try {
            // Combine selected symptoms into a string for the backend
            const symptomsString = selectedSymptoms.join(", ");
            const payload = { ...formData, symptoms: symptomsString };

            const { data } = await api.post('/ai/analyze', payload);
            setResult(data);
            toast.success('Analysis Complete');
        } catch (error) {
            toast.error('Analysis failed. Try again.');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FaBrain style={{ color: 'var(--primary)' }} /> Smart Symptom Checker
            </h2>

            <div className="main-layout" style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '2rem' }}>
                {/* Left Column: Form & Selection */}
                <div className="card">
                    <form onSubmit={handleSubmit}>
                        <h4 style={{ marginBottom: '1rem', color: 'var(--secondary)' }}>1. Patient Details</h4>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                                <label className="form-label">Age</label>
                                <input
                                    name="age"
                                    type="number"
                                    className="form-input"
                                    value={formData.age}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                                <label className="form-label">Gender</label>
                                <select name="gender" className="form-input" value={formData.gender} onChange={handleChange}>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                        </div>

                        <h4 style={{ marginBottom: '1rem', color: 'var(--secondary)' }}>2. Select Body Area</h4>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                            {Object.keys(SYMPTOM_DATA).map(part => (
                                <button
                                    key={part}
                                    type="button"
                                    onClick={() => setSelectedPart(part)}
                                    className={`btn ${selectedPart === part ? 'btn-primary' : ''}`}
                                    style={{
                                        flex: '1 0 30%',
                                        background: selectedPart === part ? 'var(--primary)' : '#f0f2f5',
                                        color: selectedPart === part ? 'white' : 'var(--dark)'
                                    }}
                                >
                                    {part}
                                </button>
                            ))}
                        </div>

                        <h4 style={{ marginBottom: '1rem', color: 'var(--secondary)' }}>3. Select Symptoms for {selectedPart}</h4>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
                            {SYMPTOM_DATA[selectedPart].map(symptom => (
                                <div
                                    key={symptom}
                                    onClick={() => toggleSymptom(symptom)}
                                    style={{
                                        cursor: 'pointer',
                                        padding: '0.5rem 1rem',
                                        borderRadius: '2rem',
                                        border: '1px solid',
                                        borderColor: selectedSymptoms.includes(symptom) ? 'var(--primary)' : '#ddd',
                                        background: selectedSymptoms.includes(symptom) ? '#e6f0ff' : 'white',
                                        color: selectedSymptoms.includes(symptom) ? 'var(--primary)' : '#555',
                                        fontWeight: selectedSymptoms.includes(symptom) ? '600' : '400',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        transition: 'all 0.2s'
                                    }}
                                >
                                    {selectedSymptoms.includes(symptom) && <FaCheck size={12} />}
                                    {symptom}
                                </div>
                            ))}
                        </div>

                        {selectedSymptoms.length > 0 && (
                            <div style={{ marginBottom: '1.5rem', padding: '1rem', background: '#f8f9fa', borderRadius: '0.5rem' }}>
                                <strong>Selected: </strong> {selectedSymptoms.join(", ")}
                            </div>
                        )}

                        <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                            {loading ? 'Analyzing...' : 'Analyze Symptoms'}
                        </button>
                    </form>
                </div>

                {/* Right Column: Results */}
                <div>
                    {result ? (
                        <div className="card" style={{ borderTop: '4px solid var(--primary)', height: 'fit-content' }}>
                            <h3 style={{ marginBottom: '1rem' }}>Analysis Report</h3>

                            <div style={{ marginBottom: '1.5rem' }}>
                                <h4 style={{ color: 'var(--secondary)', marginBottom: '0.5rem' }}>Potential Conditions</h4>
                                <ul style={{ listStyle: 'none', padding: 0 }}>
                                    {result.diagnoses.map((d, index) => (
                                        <li key={index} style={{
                                            background: '#f8f9fa', padding: '1rem', marginBottom: '0.5rem', borderRadius: '0.5rem',
                                            borderLeft: `4px solid ${d.probability === 'High' ? 'var(--danger)' : d.probability === 'Medium' ? 'var(--warning)' : 'var(--info)'}`
                                        }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                                                <strong>{d.condition}</strong>
                                                <span className={`badge ${d.probability === 'High' ? 'badge-danger' : 'badge-warning'}`}>{d.probability}</span>
                                            </div>
                                            <p style={{ margin: 0, fontSize: '0.9rem', color: '#555' }}>{d.explanation}</p>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
                                <div style={{ background: '#e6f0ff', padding: '1rem', borderRadius: '0.5rem' }}>
                                    <h4 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>Recommendation</h4>
                                    <p>{result.recommendation}</p>
                                </div>
                                <div style={{ background: '#d4edda', padding: '1rem', borderRadius: '0.5rem' }}>
                                    <h4 style={{ color: '#155724', marginBottom: '0.5rem' }}>Recommended Specialist</h4>
                                    <p style={{ fontWeight: 'bold' }}>{result.specialist}</p>
                                </div>
                            </div>

                            <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.8rem', color: '#888' }}>
                                * Generated by AI. Consult a doctor for medical advice.
                            </div>
                        </div>
                    ) : (
                        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', minHeight: '400px', color: '#888' }}>
                            <FaUserMd size={48} style={{ marginBottom: '1rem', color: '#ddd' }} />
                            <p>Select your symptoms and click Analyze to generate a report.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AIDiagnosis;
