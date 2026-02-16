import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMatch } from '../context/MatchContext';
import ScoreHeader from '../components/ScoreHeader';
import ControlPanel from '../components/ControlPanel';
import ThisOver from '../components/ThisOver';

const LiveMatchScreen = () => {
  const navigate = useNavigate();
  const { matchState, bowl, undo } = useMatch();

  useEffect(() => {
    if (!matchState) {
      navigate('/setup');
    }
  }, [matchState, navigate]);

  if (!matchState) return null;

  return (
    <div className="flex-col flex-1" style={{ height: '100vh' }}>
      {/* Header */}
      <ScoreHeader
        score={matchState.score}
        battingTeam={matchState.teams.batting}
        bowlingTeam={matchState.teams.bowling}
      />

      {/* Match Status / Players (Simplistic View) */}
      <div className="flex-col p-md flex-1">
        <div className="flex-row justify-between p-sm" style={{ background: 'var(--bg-tertiary)', borderRadius: '8px' }}>
          <div className="flex-col">
            <span style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-xs)' }}>BATTER</span>
            <span style={{ fontSize: 'var(--font-md)', fontWeight: 'bold' }}>{matchState.striker}</span>
          </div>
          <div className="flex-col align-end">
            <span style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-xs)' }}>BOWLER</span>
            <span style={{ fontSize: 'var(--font-md)', fontWeight: 'bold' }}>{matchState.bowler}</span>
          </div>
        </div>

        {/* Center area could have more details or history later */}
        <div className="flex-1 flex-col justify-center align-center">
          {matchState.isMatchComplete && (
            <div style={{ padding: '20px', background: 'var(--accent-primary)', borderRadius: '10px' }}>
              <h2>MATCH COMPLETE</h2>
              <p>Innings finished.</p>
            </div>
          )}
        </div>
      </div>

      {/* Footer Area */}
      <div style={{ marginTop: 'auto' }}>
        <div className="flex-row justify-center p-sm">
          <button
            onClick={() => navigate('/history')}
            style={{
              background: 'transparent',
              color: 'var(--accent-secondary)',
              border: 'none',
              fontSize: 'var(--font-sm)',
              textDecoration: 'underline'
            }}
          >
            View Match History
          </button>
        </div>
        <ThisOver balls={matchState.currentOver} bowler={matchState.bowler} />
        <ControlPanel onBowl={bowl} onUndo={undo} />
      </div>
    </div>
  );
};

export default LiveMatchScreen;
