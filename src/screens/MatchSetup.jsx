import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { useMatch } from '../context/MatchContext';

const MatchSetup = () => {
  const navigate = useNavigate();
  const { dispatch } = useMatch();
  const [overs, setOvers] = useState(20);

  const startMatch = () => {
    dispatch({ type: 'RESET_MATCH', payload: { targetOvers: parseInt(overs) } });
    navigate('/live');
  };

  return (
    <Layout>
      <div className="flex flex-col items-center justify-center min-h-screen p-6 gap-8">
        <h1 className="text-4xl font-black text-primary tracking-tighter">START MATCH</h1>

        <div className="w-full max-w-xs">
          <label className="block text-sm font-bold text-gray-500 uppercase tracking-widest mb-2">Total Overs</label>
          <input
            type="number"
            value={overs}
            onChange={(e) => setOvers(e.target.value)}
            className="w-full bg-white dark:bg-surface-dark text-4xl font-bold py-4 px-6 rounded-2xl border-2 border-gray-200 dark:border-gray-800 text-center focus:border-primary focus:ring-0 outline-none transition-colors"
          />
        </div>

        <button
          onClick={startMatch}
          className="w-full max-w-xs py-5 rounded-2xl bg-primary text-white font-black text-xl tracking-widest uppercase shadow-lg shadow-primary/30 active:scale-95 transition-all"
        >
          Start Scoring
        </button>
      </div>
    </Layout>
  );
};

export default MatchSetup;
