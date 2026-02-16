import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { useMatch } from '../context/MatchContext';

const MatchHistory = () => {
  const navigate = useNavigate();
  const { state } = useMatch();
  const { history, currentOver } = state;

  // Combine history and current over for display, reversed to show newest first
  const allOvers = [...history, currentOver].filter(over => over.length > 0).reverse();

  return (
    <Layout>
      <div className="p-4 flex flex-col h-full">
        <div className="flex justify-between items-center mb-6">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800">
            <span className="material-icons">arrow_back</span>
          </button>
          <h2 className="text-xl font-bold text-gray-800 dark:text-white uppercase tracking-wider">Match History</h2>
          <div className="w-10"></div> {/* Spacer */}
        </div>

        <div className="flex-grow overflow-y-auto no-scrollbar space-y-4 pb-20">
          {allOvers.map((over, overIndex) => {
            // Calculate over number (reverse index logic needed if we want real over numbers)
            // It's easier to map the original history and reverse the result array.
            // Let's stick to simple mapping for now.

            const overNumber = history.length + (currentOver.length > 0 ? 1 : 0) - overIndex;
            const overRuns = over.reduce((acc, ball) => acc + ball.runs + (ball.extraRuns || 0), 0);
            const overWickets = over.filter(b => b.isWicket).length;

            return (
              <div key={overIndex} className="bg-white dark:bg-surface-dark rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-800">
                <div className="flex justify-between items-center mb-2 border-b border-gray-100 dark:border-gray-800 pb-2">
                  <span className="font-bold text-gray-500 dark:text-gray-400 text-sm uppercase">Over {overNumber}</span>
                  <span className="font-bold text-primary text-sm">{overRuns} Runs {overWickets > 0 && `• ${overWickets} Wickets`}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {over.map((ball) => (
                    <div key={ball.id} className="flex flex-col items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm 
                                                ${ball.isWicket ? 'bg-red-600 text-white' :
                          ball.runs === 4 || ball.runs === 6 ? 'bg-primary text-white' :
                            'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'}`}>
                        {ball.isWicket ? 'W' : ball.runs}
                      </div>
                      <span className="text-[9px] text-gray-400 mt-1 uppercase">
                        {ball.type !== 'legal' ? ball.type.replace('_', ' ') : ''}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
          {allOvers.length === 0 && (
            <div className="text-center text-gray-400 py-10">
              No balls bowled yet.
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default MatchHistory;
