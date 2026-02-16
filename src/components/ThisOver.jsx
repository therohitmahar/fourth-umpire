import React from 'react';
import { BALL_OUTCOMES } from '../utils/scoring';

const BallBubble = ({ ball }) => {
  let display = ball.runs;
  let bg = 'var(--bg-tertiary)';
  let color = 'var(--text-primary)';

  if (ball.isWicket) {
    display = 'W';
    bg = 'var(--accent-danger)';
    color = 'white';
  } else if (ball.isWide) {
    display = 'WD'; // Check if we want WD+Runs?
    bg = 'var(--accent-warning)';
    color = 'black';
  } else if (ball.isNoBall) {
    display = 'NB';
    bg = 'var(--accent-warning)';
    color = 'black';
  } else if (ball.runs === 4 || ball.runs === 6) {
    bg = 'var(--accent-primary)';
    color = 'white';
  }

  return (
    <div style={{
      width: '36px',
      height: '36px',
      borderRadius: '50%',
      background: bg,
      color: color,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 'bold',
      marginRight: 'var(--space-sm)',
      fontSize: 'var(--font-sm)'
    }}>
      {display}
    </div>
  );
};

const ThisOver = ({ balls, bowler }) => {
  return (
    <div className="flex-col p-md" style={{ borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
      <div className="flex-row justify-between mb-sm" style={{ marginBottom: 'var(--space-sm)' }}>
        <span style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-sm)' }}>THIS OVER</span>
        <span style={{ color: 'var(--text-primary)', fontSize: 'var(--font-sm)' }}>{bowler}</span>
      </div>
      <div className="flex-row" style={{ overflowX: 'auto', paddingBottom: '4px' }}>
        {balls.map((ball) => (
          <BallBubble key={ball.id} ball={ball} />
        ))}
        {balls.length === 0 && <span style={{ color: 'var(--text-muted)', fontSize: 'var(--font-sm)' }}>Yielding...</span>}
      </div>
    </div>
  );
};

export default ThisOver;
