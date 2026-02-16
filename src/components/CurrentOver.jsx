import React from 'react';

const CurrentOver = ({ balls = [] }) => {
  const currentOverRuns = balls.reduce((acc, ball) => acc + ball.runs + (ball.extraRuns || 0), 0);

  // Fill remaining spots with placeholders to maintain 6-ball visual structure (optional, but good for UI)
  // Actually, design shows horizontal scrolling, so we just show what we have + maybe one placeholder?
  // Let's stick to showing the actual balls.

  const getBallStyle = (ball) => {
    if (ball.isWicket) return "bg-red-600 text-white shadow-lg shadow-red-600/30";
    if (ball.runs === 4) return "bg-primary text-white border-2 border-primary shadow-lg shadow-primary/30";
    if (ball.runs === 6) return "bg-primary text-white border-2 border-primary shadow-lg shadow-primary/30";
    return "bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300";
  };

  const getBallLabel = (ball) => {
    if (ball.isWicket) return "W";
    if (ball.type === 'wide') return `WD${ball.runs > 0 ? '+' + ball.runs : ''}`;
    if (ball.type === 'no_ball') return `NB${ball.runs > 0 ? '+' + ball.runs : ''}`;
    return ball.runs;
  };

  return (
    <section className="flex-none px-4 pb-4 w-full max-w-md mx-auto relative z-10">
      <div className="bg-surface-light dark:bg-surface-dark rounded-2xl p-4 shadow-sm border border-gray-200 dark:border-gray-800">
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs font-bold uppercase text-gray-500 dark:text-gray-400 tracking-widest">This Over</span>
          <span className="text-sm font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">{currentOverRuns} Runs</span>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {balls.map((ball, index) => (
            <div key={ball.id || index} className={`flex-none w-14 h-14 rounded-full flex items-center justify-center font-bold text-xl ${getBallStyle(ball)}`}>
              {getBallLabel(ball)}
            </div>
          ))}
          {/* Placeholder for next ball */}
          <div className="flex-none w-14 h-14 rounded-full bg-transparent border-2 border-dashed border-gray-300 dark:border-gray-700 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-700"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CurrentOver;
