import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMatch } from '../context/MatchContext';

const MatchSetupScreen = () => {
  const navigate = useNavigate();
  const { startNewMatch } = useMatch();

  const [overs, setOvers] = useState(5);
  const [teamA, setTeamA] = useState('Team A');
  const [teamB, setTeamB] = useState('Team B');

  const handleStart = () => {
    startNewMatch(overs, teamA, teamB);
    navigate('/live');
  };

  return (
    <div className="flex-col p-md flex-1">
      <div className="flex-1 flex-col justify-center">
        <h1 className="text-center" style={{ marginBottom: 'var(--space-xl)' }}>New Match</h1>

        <div className="flex-col" style={{ gap: 'var(--space-md)' }}>
          <div className="flex-col">
            <label style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-xs)' }}>Total Overs</label>
            <div className="flex-row justify-between align-center" style={{ background: 'var(--bg-tertiary)', padding: 'var(--space-sm)', borderRadius: '8px' }}>
              <button
                onClick={() => setOvers(Math.max(1, overs - 1))}
                style={{ background: 'transparent', color: 'var(--text-primary)', fontSize: 'var(--font-xl)', width: '40px' }}
              >-</button>
              <span style={{ fontSize: 'var(--font-xl)', fontWeight: 'bold' }}>{overs}</span>
              <button
                onClick={() => setOvers(overs + 1)}
                style={{ background: 'transparent', color: 'var(--text-primary)', fontSize: 'var(--font-xl)', width: '40px' }}
              >+</button>
            </div>
          </div>

          <div className="flex-col">
            <label style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-xs)' }}>Batting Team</label>
            <input
              type="text"
              value={teamA}
              onChange={(e) => setTeamA(e.target.value)}
              style={{
                background: 'var(--bg-tertiary)',
                border: 'none',
                padding: 'var(--space-md)',
                color: 'var(--text-primary)',
                borderRadius: '8px',
                fontSize: 'var(--font-md)'
              }}
            />
          </div>

          <div className="flex-col">
            <label style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-xs)' }}>Bowling Team</label>
            <input
              type="text"
              value={teamB}
              onChange={(e) => setTeamB(e.target.value)}
              style={{
                background: 'var(--bg-tertiary)',
                border: 'none',
                padding: 'var(--space-md)',
                color: 'var(--text-primary)',
                borderRadius: '8px',
                fontSize: 'var(--font-md)'
              }}
            />
          </div>
        </div>
      </div>

      <button
        onClick={handleStart}
        style={{
          background: 'var(--accent-primary)',
          color: 'white',
          border: 'none',
          padding: 'var(--space-md)',
          borderRadius: '12px',
          fontSize: 'var(--font-lg)',
          fontWeight: 'bold',
          marginTop: 'var(--space-xl)'
        }}
      >
        Start Match
      </button>
    </div>
  );
};

export default MatchSetupScreen;
