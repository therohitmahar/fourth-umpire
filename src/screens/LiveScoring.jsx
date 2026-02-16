import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import ScoreHeader from '../components/ScoreHeader';
import CurrentOver from '../components/CurrentOver';
import ScoringControl from '../components/ScoringControl';
import ExtraRunsModal from '../components/ExtraRunsModal';
import { useMatch } from '../context/MatchContext';
import { BALL_TYPES } from '../utils/scoringEngine';

const LiveScoring = () => {
  const { state, dispatch } = useMatch();
  const [showExtrasModal, setShowExtrasModal] = useState(false);
  const [extraType, setExtraType] = useState(null);
  const navigate = useNavigate();

  const isMatchOver = state.wickets >= 10 || state.oversBowled >= state.targetOvers;

  const handleScore = (runs, isWicket = false) => {
    if (isMatchOver) return;
    dispatch({
      type: 'ADD_BALL',
      payload: { runs, isWicket, type: BALL_TYPES.LEGAL },
    });
  };

  const handleExtrasClick = (type) => {
    setExtraType(type);
    setShowExtrasModal(true);
  };

  const handleExtrasConfirm = (runs) => {
    dispatch({
      type: 'ADD_BALL',
      payload: {
        runs,
        type: extraType,
        isWicket: false
      },
    });
    setShowExtrasModal(false);
    setExtraType(null);
  };

  const handleUndo = () => {
    dispatch({ type: 'UNDO_LAST_BALL' });
  };

  return (
    <Layout>
      <ScoreHeader
        totalRuns={state.totalRuns}
        wickets={state.wickets}
        overs={state.oversBowled}
        balls={state.ballsBowledInCurrentOver}
        targetOvers={state.targetOvers}
      />

      <div className="flex-grow flex items-center justify-center">
        {isMatchOver && (
          <div className="bg-primary/10 border-2 border-primary p-6 rounded-2xl flex flex-col items-center gap-4 m-4">
            <h2 className="text-2xl font-black text-primary uppercase">Match Complete</h2>
            <button onClick={() => navigate('/history')} className="bg-primary text-white font-bold py-3 px-8 rounded-xl shadow-lg shadow-primary/30 active:scale-95 transition-all uppercase tracking-wide">
              View Summary
            </button>
          </div>
        )}
      </div>

      <CurrentOver balls={state.currentOver} />

      <ScoringControl
        onScore={handleScore}
        onUndo={handleUndo}
        onExtras={handleExtrasClick}
      />

      {showExtrasModal && (
        <ExtraRunsModal
          type={extraType}
          onClose={() => setShowExtrasModal(false)}
          onConfirm={handleExtrasConfirm}
        />
      )}
    </Layout>
  );
};

export default LiveScoring;
