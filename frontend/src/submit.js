// submit.js — Part 4: Backend integration with styled result alert

import { useState } from 'react';
import { useStore } from './store';
import { useShallow } from 'zustand/react/shallow';

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

export const SubmitButton = () => {
    const { nodes, edges } = useStore(useShallow(selector));
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        setLoading(true);
        try {
            const response = await fetch('http://localhost:8000/pipelines/parse', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nodes, edges }),
            });
            const data = await response.json();
            setResult(data);
        } catch (err) {
            setResult({ error: 'Failed to connect to backend.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="submit-bar">
            <button
                className="submit-btn"
                onClick={handleSubmit}
                disabled={loading}
            >
                {loading ? (
                    <span className="submit-btn__spinner" />
                ) : (
                    '▶ Submit Pipeline'
                )}
            </button>

            {result && (
                <div className="result-modal-backdrop" onClick={() => setResult(null)}>
                    <div className="result-modal" onClick={(e) => e.stopPropagation()}>
                        <h3 className="result-modal__title">Pipeline Analysis</h3>

                        {result.error ? (
                            <p className="result-modal__error">{result.error}</p>
                        ) : (
                            <div className="result-modal__grid">
                                <div className="result-modal__stat">
                                    <span className="result-modal__stat-value">{result.num_nodes}</span>
                                    <span className="result-modal__stat-label">Nodes</span>
                                </div>
                                <div className="result-modal__stat">
                                    <span className="result-modal__stat-value">{result.num_edges}</span>
                                    <span className="result-modal__stat-label">Edges</span>
                                </div>
                                <div className={`result-modal__stat ${result.is_dag ? 'result-modal__stat--success' : 'result-modal__stat--error'}`}>
                                    <span className="result-modal__stat-value">
                                        {result.is_dag ? '✓ Yes' : '✗ No'}
                                    </span>
                                    <span className="result-modal__stat-label">Is DAG</span>
                                </div>
                            </div>
                        )}

                        <button className="result-modal__close" onClick={() => setResult(null)}>
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
