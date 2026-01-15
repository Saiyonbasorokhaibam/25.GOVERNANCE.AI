import React from 'react';

export default function AnalysisResult({ result }) {
    if (!result) return null;

    const getPriorityColor = (priority) => {
        switch (priority?.toLowerCase()) {
            case 'high': return '#d32f2f'; // Red
            case 'medium': return '#f57c00'; // Orange
            case 'low': return '#388e3c'; // Green
            default: return '#757575'; // Grey
        }
    };

    const priorityColor = getPriorityColor(result.priority);

    return (
        <div className="card" style={{ marginTop: '2rem', borderLeft: `6px solid ${priorityColor}` }}>
            <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Analysis Result</h2>
                    <span style={{
                        display: 'inline-block',
                        backgroundColor: '#eceff1',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '16px',
                        fontSize: '0.85rem',
                        fontWeight: '600',
                        color: '#455a64'
                    }}>
                        {result.category}
                    </span>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', color: '#757575' }}>Priority</div>
                    <div style={{ color: priorityColor, fontWeight: '800', fontSize: '1.1rem' }}>
                        {result.priority ? result.priority.toUpperCase() : 'UNKNOWN'}
                    </div>
                </div>
            </div>

            <div style={{ backgroundColor: '#fafafa', padding: '1rem', borderRadius: '8px', border: '1px solid #eeeeee' }}>
                <h3 style={{ fontSize: '0.9rem', color: '#424242', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Official Summary</h3>
                <p style={{ fontSize: '1rem', color: '#212121', lineHeight: '1.6' }}>
                    {result.summary}
                </p>
            </div>
        </div>
    );
}
