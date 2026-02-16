import React from 'react';
import { BALL_TYPES } from '../utils/scoringEngine';

const ExtraRunsModal = ({ type, onClose, onConfirm }) => {
  const title = type === BALL_TYPES.WIDE ? "Wide Ball" : "No Ball";

  return (
    <div className="absolute inset-0 bg-white/95 dark:bg-[#1e1e1e]/95 backdrop-blur-sm z-20 flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-sm">
        <div className="flex justify-between items-end mb-6 px-2">
          <h3 className="text-2xl font-black text-gray-800 dark:text-white uppercase tracking-tight">Extra Runs</h3>
          <span className="px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 font-bold rounded-lg text-sm uppercase tracking-wider border border-orange-200 dark:border-orange-800">{title}</span>
        </div>
        <div className="grid grid-cols-4 gap-4 mb-6">
          {[0, 1, 2, 3, 4, 6].map(runs => (
            <button
              key={runs}
              onClick={() => onConfirm(runs)}
              className={`aspect-square rounded-full font-bold text-2xl border-2 transition-all active:scale-95 shadow-sm 
                            ${runs >= 4
                  ? 'bg-primary text-white border-primary shadow-lg shadow-primary/30'
                  : 'bg-gray-100 dark:bg-gray-800 hover:bg-orange-50 dark:hover:bg-orange-900/20 text-gray-800 dark:text-gray-100 border-transparent hover:border-primary'}`}
            >
              {runs}
            </button>
          ))}
        </div>
        <button onClick={onClose} className="w-full py-4 rounded-xl bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-300 font-bold text-sm uppercase tracking-widest hover:bg-gray-300 dark:hover:bg-gray-700 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
          <span className="material-icons text-lg">close</span>
          Cancel
        </button>
      </div>
    </div>
  );
};

export default ExtraRunsModal;
