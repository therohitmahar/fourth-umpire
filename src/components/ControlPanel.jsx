import React from 'react';
import { BALL_OUTCOMES } from '../utils/scoring';

const ControlButton = ({ label, value, onClick, color }) => (
  <button
    onClick={() => onClick(value)}
    style={{
      flex: 1,
      margin: '4px',
      aspectRatio: '1',
      borderRadius: '50%',
      border: 'none',
      background: color || 'var(--bg-tertiary)',
      color: 'var(--text-primary)',
      fontSize: 'var(--font-lg)',
      fontWeight: 'bold',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
    }}
  >
    {label}
  </button>
);

const ControlPanel = ({ onBowl, onUndo }) => {
  return (
    <div className="flex-col p-md" style={{ background: 'var(--bg-secondary)', marginTop: 'auto' }}>
      {/* Row 1: 0, 1, 2, 3 */}
      <div className="flex-row justify-between">
        <ControlButton label="0" value={BALL_OUTCOMES.DOT} onClick={onBowl} />
        <ControlButton label="1" value={BALL_OUTCOMES.ONE} onClick={onBowl} />
        <ControlButton label="2" value={BALL_OUTCOMES.TWO} onClick={onBowl} />
        <ControlButton label="3" value={BALL_OUTCOMES.THREE} onClick={onBowl} />
      </div>

      {/* Row 2: 4, 6, WD, NB */}
      <div className="flex-row justify-between">
        <ControlButton label="4" value={BALL_OUTCOMES.FOUR} onClick={onBowl} color="var(--accent-primary)" />
        <ControlButton label="6" value={BALL_OUTCOMES.SIX} onClick={onBowl} color="var(--accent-primary)" />
        <ControlButton label="WD" value={BALL_OUTCOMES.WIDE} onClick={onBowl} color="var(--accent-warning)" />
        <ControlButton label="NB" value={BALL_OUTCOMES.NO_BALL} onClick={onBowl} color="var(--accent-warning)" />
      </div>

      {/* Row 3: Wicket, Undo */}
      <div className="flex-row justify-between p-sm">
        <button
          onClick={() => onBowl(BALL_OUTCOMES.WICKET)}
          style={{
            flex: 2,
            background: 'var(--accent-danger)',
            color: 'white',
            border: 'none',
            padding: 'var(--space-md)',
            borderRadius: '8px',
            fontSize: 'var(--font-lg)',
            fontWeight: 'bold',
            marginRight: 'var(--space-md)'
          }}
        >
          WICKET
        </button>

        <button
          onClick={onUndo}
          style={{
            flex: 1,
            background: 'var(--bg-tertiary)',
            color: 'var(--text-secondary)',
            border: '1px solid var(--border-color)',
            padding: 'var(--space-md)',
            borderRadius: '8px',
            fontSize: 'var(--font-md)',
          }}
        >
          UNDO
        </button>
      </div>
    </div>
  );
};

export default ControlPanel;
