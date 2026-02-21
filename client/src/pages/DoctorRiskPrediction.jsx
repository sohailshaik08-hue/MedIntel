import { useState } from 'react';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { FaHeartbeat, FaNotesMedical, FaUserInjured } from 'react-icons/fa';

const DoctorRiskPrediction = () => {
    const [formData, setFormData] = useState({
        age: '',
        bp: '',
        sugar: '',
        bmi: '',
        history: ''
    });
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await api.post('/ai/risk', formData);
            setResults(data);
        } catch (error) {
            toast.error("Failed to predict risk");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <h2 className="mb-4">AI Patient Risk Prediction</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>

                {/* Input Form */}
                <div className="card">
                    <h3>Patient Vitals</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Age</label>
                            <input type="number" name="age" className="form-input" value={formData.age} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>Blood Pressure (e.g. 120/80)</label>
                            <input type="text" name="bp" className="form-input" value={formData.bp} onChange={handleChange} required placeholder="120/80" />
                        </div>
                        <div className="form-group">
                            <label>Sugar Level (mg/dL)</label>
                            <input type="number" name="sugar" className="form-input" value={formData.sugar} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>BMI</label>
                            <input type="number" name="bmi" className="form-input" value={formData.bmi} onChange={handleChange} required step="0.1" />
                        </div>
                        <div className="form-group">
                            <label>Past Medical History</label>
                            <textarea name="history" className="form-input" value={formData.history} onChange={handleChange} placeholder="e.g. Smoker, Family history of diabetes..." rows="3"></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                            {loading ? 'Predicting Risks...' : 'Analyze Risk'}
                        </button>
                    </form>
                </div>

                {/* Results Display */}
                <div>
                    {results ? (
                        <div className="card" style={{ background: '#f8f9fa' }}>
                            <h3 className="mb-3" style={{ color: 'var(--primary)' }}>Risk Assessment Report</h3>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                                <div style={{ background: 'white', padding: '1rem', borderRadius: '8px', textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                                    <FaHeartbeat size={24} color="#e74c3c" />
                                    <h4 style={{ margin: '0.5rem 0' }}>Heart Risk</h4>
                                    <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: parseInt(results.heartRisk) > 50 ? '#e74c3c' : '#27ae60' }}>
                                        {results.heartRisk}
                                    </span>
                                </div>
                                <div style={{ background: 'white', padding: '1rem', borderRadius: '8px', textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                                    <FaNotesMedical size={24} color="#f39c12" />
                                    <h4 style={{ margin: '0.5rem 0' }}>Diabetes Risk</h4>
                                    <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: parseInt(results.diabetesRisk) > 50 ? '#e74c3c' : '#27ae60' }}>
                                        {results.diabetesRisk}
                                    </span>
                                </div>
                            </div>

                            <div style={{ background: 'white', padding: '1rem', borderRadius: '8px', marginBottom: '1rem', borderLeft: '4px solid #3498db' }}>
                                <h5><FaUserInjured /> Hospitalization Probability</h5>
                                <p style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{results.hospitalizationProbability}</p>
                            </div>

                            <div style={{ background: 'white', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
                                <h5>Analysis</h5>
                                <p style={{ color: '#555' }}>{results.analysis}</p>
                            </div>

                            <div style={{ background: 'white', padding: '1rem', borderRadius: '8px' }}>
                                <h5>Recommendations</h5>
                                <ul style={{ paddingLeft: '1.2rem', color: '#555' }}>
                                    {results.recommendations.map((rec, i) => (
                                        <li key={i}>{rec}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ) : (
                        <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#999' }}>
                            <div style={{ textAlign: 'center' }}>
                                <FaNotesMedical size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                                <p>Enter patient vitals to generate a risk report.</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DoctorRiskPrediction;
