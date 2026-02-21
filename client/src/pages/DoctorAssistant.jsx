import { useState, useRef, useEffect } from 'react';
import api from '../utils/api';
import { FaRobot, FaUserMd, FaPaperPlane } from 'react-icons/fa';

const DoctorAssistant = () => {
    const [messages, setMessages] = useState([
        { sender: 'ai', text: 'Hello Doctor! I am your AI medical assistant. How can I help you today? You can ask about treatments, drug interactions, or patient explanations.' }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMessage = { sender: 'user', text: input };
        const updatedMessages = [...messages, userMessage]; // Local state update

        setMessages(updatedMessages);
        setInput('');
        setLoading(true);

        try {
            // Send full conversation history context
            const { data } = await api.post('/ai/assistant', {
                message: userMessage.text,
                history: updatedMessages
            });

            const aiMessage = { sender: 'ai', text: data.reply };
            setMessages(prev => [...prev, aiMessage]);
        } catch (error) {
            const errorMessage = { sender: 'ai', text: 'Sorry, I encountered an error answering your question.' };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ height: 'calc(100vh - 100px)', display: 'flex', flexDirection: 'column' }}>
            <h2 className="mb-3">AI Smart Assistant</h2>

            <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '0', overflow: 'hidden' }}>
                <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', background: '#f5f7fa' }}>
                    {messages.map((msg, index) => (
                        <div key={index} style={{
                            display: 'flex',
                            justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                            marginBottom: '1rem'
                        }}>
                            <div style={{
                                display: 'flex',
                                flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row',
                                alignItems: 'flex-start',
                                maxWidth: '80%'
                            }}>
                                <div style={{
                                    width: '35px',
                                    height: '35px',
                                    borderRadius: '50%',
                                    background: msg.sender === 'user' ? 'var(--primary)' : '#2ecc71',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'white',
                                    margin: msg.sender === 'user' ? '0 0 0 10px' : '0 10px 0 0',
                                    flexShrink: 0
                                }}>
                                    {msg.sender === 'user' ? <FaUserMd /> : <FaRobot />}
                                </div>
                                <div style={{
                                    background: msg.sender === 'user' ? 'var(--primary)' : 'white',
                                    color: msg.sender === 'user' ? 'white' : '#333',
                                    padding: '1rem',
                                    borderRadius: '12px',
                                    boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
                                    lineHeight: '1.5'
                                }}>
                                    {msg.text}
                                </div>
                            </div>
                        </div>
                    ))}
                    {loading && (
                        <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '1rem' }}>
                            <div style={{ marginLeft: '45px', background: 'white', padding: '0.5rem 1rem', borderRadius: '12px' }}>
                                <span className="typing-dot">.</span><span className="typing-dot">.</span><span className="typing-dot">.</span>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div style={{ padding: '1rem', background: 'white', borderTop: '1px solid #eee' }}>
                    <form onSubmit={handleSend} style={{ display: 'flex', gap: '1rem' }}>
                        <input
                            type="text"
                            className="form-input"
                            style={{ margin: 0 }}
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask me anything..."
                            disabled={loading}
                        />
                        <button type="submit" className="btn btn-primary" disabled={loading || !input.trim()}>
                            <FaPaperPlane />
                        </button>
                    </form>
                </div>
            </div>
            <style>{`
                .typing-dot {
                    animation: typing 1.4s infinite ease-in-out both;
                    font-size: 1.5rem;
                    margin: 0 2px;
                }
                .typing-dot:nth-child(1) { animation-delay: -0.32s; }
                .typing-dot:nth-child(2) { animation-delay: -0.16s; }
                
                @keyframes typing {
                    0%, 80%, 100% { transform: scale(0); }
                    40% { transform: scale(1); }
                }
            `}</style>
        </div>
    );
};

export default DoctorAssistant;
