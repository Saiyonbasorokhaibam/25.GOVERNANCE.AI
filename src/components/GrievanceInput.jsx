import React, { useState, useEffect } from 'react';
import { Send, Zap, Mic, MicOff } from 'lucide-react';

export default function GrievanceInput({ onAnalyze, isAnalyzing, hasKey }) {
    const [text, setText] = useState('');
    const [isListening, setIsListening] = useState(false);
    const [recognition, setRecognition] = useState(null);

    useEffect(() => {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            const recognizer = new SpeechRecognition();
            recognizer.continuous = false;
            recognizer.interimResults = false;
            recognizer.lang = 'en-US';

            recognizer.onstart = () => setIsListening(true);
            recognizer.onend = () => setIsListening(false);
            recognizer.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                setText(prev => (prev ? prev + ' ' + transcript : transcript));
            };

            recognizer.onerror = (event) => {
                console.error("Speech recognition error", event.error);
                setIsListening(false);
            };

            setRecognition(recognizer);
        }
    }, []);

    const toggleListening = () => {
        if (!recognition) {
            alert("Your browser does not support voice input. Please use Google Chrome or Edge.");
            return;
        }
        if (isListening) {
            recognition.stop();
        } else {
            recognition.start();
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim() && hasKey) {
            onAnalyze(text);
        }
    };

    return (
        <div style={{ width: '100%', maxWidth: '800px', margin: '0 auto' }}>
            <form onSubmit={handleSubmit} style={{ position: 'relative' }}>
                <div style={{ position: 'relative' }}>
                    <textarea
                        className="modern-input"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Describe the grievance here... (e.g., 'Water leakage on Main Street causing flooding')"
                        required
                        disabled={isAnalyzing}
                    />

                    {/* Mic Button */}
                    <button
                        type="button"
                        onClick={toggleListening}
                        style={{
                            position: 'absolute',
                            top: '15px',
                            right: '15px',
                            background: isListening ? '#ffebee' : 'transparent',
                            border: 'none',
                            borderRadius: '50%',
                            padding: '8px',
                            cursor: 'pointer',
                            transition: 'all 0.2s'
                        }}
                        title="Speak grievance"
                    >
                        {isListening ? (
                            <MicOff size={24} color="#d32f2f" className="pulse-animation" />
                        ) : (
                            <Mic size={24} color="#999" />
                        )}
                    </button>
                </div>

                <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'center' }}>
                    <button
                        type="submit"
                        className="btn-hero"
                        disabled={isAnalyzing || !text.trim() || !hasKey}
                        title={!hasKey ? "Please configure API Key first" : "Analyze"}
                    >
                        {isAnalyzing ? (
                            <>Analyzing...</>
                        ) : (
                            <>
                                Analyze Grievance <Send size={18} />
                            </>
                        )}
                    </button>
                </div>

                {!hasKey && (
                    <p style={{ textAlign: 'center', marginTop: '1rem', color: 'var(--color-primary)', fontSize: '0.9rem' }}>
                        ⚠️ Please set your API Key in the top right menu to continue.
                    </p>
                )}
            </form>

            {isListening && (
                <p style={{ textAlign: 'center', marginTop: '0.5rem', fontSize: '0.85rem', color: '#d32f2f', fontWeight: 'bold' }}>
                    Listening... Speak now.
                </p>
            )}
        </div>
    );
}
