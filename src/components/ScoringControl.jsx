import { useNavigate } from 'react-router-dom';
import { BALL_TYPES } from '../utils/scoringEngine';

const ScoringControl = ({ onScore, onUndo, onExtras }) => {
  const navigate = useNavigate();
  return (
    <main className="relative flex-none bg-white dark:bg-surface-dark rounded-t-[2.5rem] shadow-[0_-8px_30px_rgba(0,0,0,0.12)] border-t border-gray-100 dark:border-gray-800 p-5 pb-8 overflow-hidden">
      <div className="grid grid-cols-3 gap-3 h-auto">
        <button onClick={() => onScore(0)} className="h-20 active:scale-95 transition-all bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-2xl flex flex-col items-center justify-center border border-transparent hover:border-gray-200 dark:hover:border-gray-700">
          <span className="text-3xl font-bold text-gray-700 dark:text-gray-200">0</span>
          <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">Dot</span>
        </button>
        <button onClick={() => onScore(1)} className="h-20 active:scale-95 transition-all bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-2xl flex items-center justify-center border border-transparent hover:border-gray-200 dark:hover:border-gray-700">
          <span className="text-3xl font-bold text-gray-700 dark:text-gray-200">1</span>
        </button>
        <button onClick={() => onScore(2)} className="h-20 active:scale-95 transition-all bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-2xl flex items-center justify-center border border-transparent hover:border-gray-200 dark:hover:border-gray-700">
          <span className="text-3xl font-bold text-gray-700 dark:text-gray-200">2</span>
        </button>
        <button onClick={() => onScore(3)} className="h-20 active:scale-95 transition-all bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-2xl flex items-center justify-center border border-transparent hover:border-gray-200 dark:hover:border-gray-700">
          <span className="text-3xl font-bold text-gray-700 dark:text-gray-200">3</span>
        </button>
        <button onClick={() => onScore(4)} className="h-20 relative active:scale-95 transition-all bg-primary/10 dark:bg-primary/10 hover:bg-primary/20 border-2 border-primary rounded-2xl flex flex-col items-center justify-center">
          <span className="text-4xl font-black text-primary dark:text-primary">4</span>
          <span className="text-[9px] font-bold text-primary uppercase tracking-widest -mt-1">Four</span>
        </button>
        <button onClick={() => onScore(6)} className="h-20 relative active:scale-95 transition-all bg-primary hover:bg-primary-dark text-white rounded-2xl flex flex-col items-center justify-center shadow-lg shadow-primary/25">
          <span className="text-4xl font-black">6</span>
          <span className="text-[9px] font-bold text-white/80 uppercase tracking-widest -mt-1">Six</span>
        </button>

        {/* Extras & Wicket */}
        <button onClick={() => onExtras(BALL_TYPES.WIDE)} className="h-16 active:scale-95 transition-all bg-orange-50 dark:bg-[#2a1c15] border border-orange-200 dark:border-orange-900/50 hover:bg-orange-100 dark:hover:bg-orange-900/30 rounded-2xl flex flex-col items-center justify-center ring-2 ring-primary ring-offset-2 ring-offset-white dark:ring-offset-surface-dark">
          <span className="text-lg font-bold text-orange-600 dark:text-orange-400">WD</span>
          <span className="text-[9px] font-bold text-orange-400/70 uppercase">Wide</span>
        </button>
        <button onClick={() => onExtras(BALL_TYPES.NO_BALL)} className="h-16 active:scale-95 transition-all bg-orange-50 dark:bg-[#2a1c15] border border-orange-200 dark:border-orange-900/50 hover:bg-orange-100 dark:hover:bg-orange-900/30 rounded-2xl flex flex-col items-center justify-center">
          <span className="text-lg font-bold text-orange-600 dark:text-orange-400">NB</span>
          <span className="text-[9px] font-bold text-orange-400/70 uppercase">No Ball</span>
        </button>
        <button onClick={() => onScore(0, true)} className="h-16 active:scale-95 transition-all bg-red-600 text-white hover:bg-red-700 rounded-2xl flex flex-col items-center justify-center shadow-md shadow-red-600/20">
          <span className="text-lg font-black">OUT</span>
          <span className="text-[9px] font-bold text-white/70 uppercase">Wicket</span>
        </button>
      </div>

      <div className="grid grid-cols-4 gap-3 mt-5">
        <button onClick={onUndo} className="col-span-3 active:scale-[0.98] transition-transform h-14 rounded-xl bg-gray-200 dark:bg-gray-800 flex items-center justify-center gap-2 text-gray-600 dark:text-gray-300 font-bold tracking-wide hover:bg-gray-300 dark:hover:bg-gray-700">
          <span className="material-icons text-xl">undo</span>
          UNDO LAST BALL
        </button>
        <button onClick={() => navigate('/history')} className="col-span-1 active:scale-[0.98] transition-transform h-14 rounded-xl border border-gray-300 dark:border-gray-700 flex flex-col items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 bg-transparent">
          <span className="material-icons text-xl">more_horiz</span>
          <span className="text-[9px] font-bold uppercase mt-0.5">More</span>
        </button>
      </div>
    </main>
  );
};

export default ScoringControl;
