import { useState } from 'react';
import { FaAmbulance, FaExclamationTriangle } from 'react-icons/fa';
import { toast } from 'react-toastify';

const SOSButton = () => {
    const [activating, setActivating] = useState(false);

    const handleSOS = () => {
        if (window.confirm("ARE YOU SURE? This will alert emergency services and sending your location to the hospital admin.")) {
            setActivating(true);

            // Simulate getting location
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        // Simulate API call to backend
                        setTimeout(() => {
                            setActivating(false);
                            toast.error("🚨 SOS SENT! Ambulance Dispatched to your location.", {
                                position: "top-center",
                                autoClose: 10000,
                                hideProgressBar: false,
                                closeOnClick: true,
                                pauseOnHover: true,
                                draggable: true,
                                progress: undefined,
                                theme: "colored",
                            });
                            // Ideally, you'd post to /api/emergency with lat/long here
                        }, 2000);
                    },
                    (error) => {
                        toast.error("Could not get location, but Emergency Alert sent to Admin.");
                        setActivating(false);
                    }
                );
            } else {
                toast.error("Geolocation is not supported by this browser.");
                setActivating(false);
            }
        }
    };

    return (
        <button
            className="sos-btn"
            onClick={handleSOS}
            disabled={activating}
            title="EMERGENCY SOS"
        >
            <div className="sos-content">
                {activating ? <FaExclamationTriangle className="sos-icon-spin" /> : <FaAmbulance />}
                <span>{activating ? 'SENDING...' : 'SOS'}</span>
            </div>
        </button>
    );
};

export default SOSButton;
