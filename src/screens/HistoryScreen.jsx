import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useMatch } from '../context/MatchContext';
import ThisOver from '../components/ThisOver'; // Reusing ThisOver component for display

const HistoryScreen = () => {
  const navigate = useNavigate();
  const { matchState } = useMatch();

  if (!matchState) {
    return (
      <div className="flex-col p-md text-center flex-1 justify-center">
        <p>No active match.</p>
        <button
          onClick={() => navigate('/setup')}
          style={{
            marginTop: '20px',
            background: 'var(--accent-primary)',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '8px'
          }}
        >
          Go to Setup
        </button>
      </div>
    );
  }

  // Reverse history to show latest first
  const reversedHistory = [...matchState.history].reverse();

  return (
    <div className="flex-col flex-1" style={{ height: '100vh', overflowY: 'auto' }}>
      <div className="p-md flex-row justify-between align-center" style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)', position: 'sticky', top: 0, zIndex: 10 }}>
        <button
          onClick={() => navigate('/live')}
          style={{
            background: 'transparent',
            color: 'var(--accent-secondary)',
            border: 'none',
            fontSize: 'var(--font-md)',
            padding: 0
          }}
        >
          ← Back to Live
        </button>
        <span style={{ fontWeight: 'bold' }}>Over History</span>
        <div style={{ width: '60px' }}></div> {/* Spacer for alignment */}
      </div>

      <div className="flex-col">
        {reversedHistory.length === 0 ? (
          <div className="p-md text-center" style={{ color: 'var(--text-secondary)' }}>
            No overs completed yet.
          </div>
        ) : (
          reversedHistory.map((over, index) => (
            <div key={over.overNumber} className="flex-col mb-sm" style={{ marginBottom: 'var(--space-md)' }}>
              <div className="flex-row justify-between p-sm" style={{ background: 'var(--bg-tertiary)' }}>
                <span style={{ fontWeight: 'bold' }}>Over {over.overNumber}</span>
                <span>{over.runsConceded} runs, {over.wicketsTaken} wkts</span>
              </div>
              {/* Reuse ThisOver visualization but maybe disable interaction if added later */}
              <ThisOver balls={over.balls} bowler={over.bowler} />
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default HistoryScreen;
