import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import GrievanceInput from './components/GrievanceInput';
import AnalysisResult from './components/AnalysisResult';
import InsightsDashboard from './components/InsightsDashboard';
import DepartmentContacts from './components/DepartmentContacts';
import Categories from './components/Categories';
import { analyzeGrievance, mockAnalyzeGrievance } from './services/aiService';

function App() {
    const [result, setResult] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [history, setHistory] = useState([]);
    const [error, setError] = useState(null);

    const [apiKey, setApiKey] = useState('');
    const [isDemoMode, setIsDemoMode] = useState(false);

    // Navigation State
    const [currentView, setCurrentView] = useState('home');

    const handleAnalyze = async (text) => {
        setIsAnalyzing(true);
        setError(null);
        setResult(null);

        try {
            let data;
            if (isDemoMode) {
                data = await mockAnalyzeGrievance(text);
            } else {
                data = await analyzeGrievance(text, apiKey);
            }

            setResult(data);
            setHistory(prev => [data, ...prev]);
        } catch (err) {
            setError(err.message);
        } finally {
            setIsAnalyzing(false);
        }
    };

    const renderContent = () => {
        switch (currentView) {
            case 'categories':
                return <Categories />;

            case 'contacts':
                return <DepartmentContacts />;

            case 'dashboard':
                return (
                    <div className="container" style={{ paddingTop: '2rem' }}>
                        <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Grievance Analytics Dashboard</h1>
                        {history.length === 0 ? (
                            <div style={{ textAlign: 'center', color: '#888', padding: '3rem' }}>
                                No grievances analyzed yet. Go to Home to submit one.
                            </div>
                        ) : (
                            <InsightsDashboard history={history} />
                        )}
                    </div>
                );

            case 'home':
            default:
                return (
                    <>
                        {/* Hero Section */}
                        <section className="hero">
                            <h1 className="hero-title">
                                Citizen Grievance <span style={{ color: 'var(--color-primary)' }}>AI Intelligence</span>
                            </h1>
                            <p className="hero-subtitle">
                                Transforming citizen complaints into actionable government insights instantly.
                            </p>

                            <GrievanceInput
                                onAnalyze={handleAnalyze}
                                isAnalyzing={isAnalyzing}
                                hasKey={!!apiKey || isDemoMode}
                            />
                        </section>

                        {/* Main Content (Results & Dashboard) */}
                        <main className="container" style={{ paddingBottom: '4rem' }}>

                            {error && (
                                <div style={{
                                    maxWidth: '800px',
                                    margin: '0 auto 2rem auto',
                                    padding: '1rem',
                                    backgroundColor: '#ffebee',
                                    color: '#c62828',
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid #ef9a9a',
                                    textAlign: 'center'
                                }}>
                                    <strong>Error:</strong> {error}
                                </div>
                            )}

                            {/* Only show the grid if we have a result or history */}
                            {(result || history.length > 0) && (
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                                    gap: '2rem',
                                    marginTop: '2rem'
                                }}>

                                    {/* Left/Main: Results */}
                                    <div style={{ flex: 1 }}>
                                        {result ? (
                                            <AnalysisResult result={result} />
                                        ) : (
                                            null
                                        )}
                                    </div>

                                    {/* Right: Recent Activity (Mini Dashboard) */}
                                    <div style={{ flex: 1 }}>
                                        <h3 style={{ marginBottom: '1rem' }}>Recent Submissions</h3>
                                        <InsightsDashboard history={history} />
                                    </div>

                                </div>
                            )}
                        </main>
                    </>
                );
        }
    };

    return (
        <div className="App">
            <Header
                apiKey={apiKey}
                setApiKey={setApiKey}
                isDemoMode={isDemoMode}
                setIsDemoMode={setIsDemoMode}
                setCurrentView={setCurrentView}
            />

            {renderContent()}

            <Footer />
        </div>
    );
}

export default App;
