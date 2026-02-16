import React from 'react';

const ScoreHeader = ({ totalRuns, wickets, overs, balls, targetOvers }) => {
  return (
    <header className="flex-none px-4 py-6 flex flex-col items-center justify-center gap-2">
      <div className="flex items-baseline justify-center">
        <span className="text-8xl font-black text-primary tracking-tighter tabular-nums leading-none drop-shadow-sm">
          {totalRuns}
          <span className="text-5xl text-gray-400 dark:text-gray-600 font-bold ml-1">/{wickets}</span>
        </span>
      </div>
      <div className="mt-2 bg-white dark:bg-surface-dark px-6 py-2 rounded-full shadow-sm border border-gray-200 dark:border-gray-800 flex items-center gap-3">
        <span className="text-xs text-gray-400 uppercase tracking-widest font-bold">OVERS</span>
        <span className="text-3xl font-bold text-gray-800 dark:text-gray-100 tabular-nums leading-none">
          {overs}.{balls}
          <span className="text-lg text-gray-400 font-medium">/{targetOvers}</span>
        </span>
      </div>
    </header>
  );
};

export default ScoreHeader;
