
import React from 'react';
import { ActiveNumber } from '../types.ts';

interface NumbersScreenProps {
  activeNumber: ActiveNumber | null;
  onCopy: (text: string) => void;
}

const NumbersScreen: React.FC<NumbersScreenProps> = ({ activeNumber, onCopy }) => {
  if (!activeNumber) {
    return (
      <div className="flex flex-col items-center justify-center h-[calc(100vh-var(--header-height)-var(--nav-height))] text-center fade-in">
        <i className="fa-solid fa-sim-card text-6xl text-slate-300 mb-6"></i>
        <h2 className="text-xl font-bold text-[--text-main]">No Active Number</h2>
        <p className="text-[--text-sub] mt-2 max-w-xs">Go to the Home tab to generate a new secure number.</p>
      </div>
    );
  }

  return (
    <div className="py-6 fade-in">
       <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-6 rounded-[--radius-lg] shadow-2xl shadow-indigo-300 text-white">
          <div className="flex items-center gap-3">
             <span className="text-3xl">{activeNumber.regionFlag}</span>
             <p className="text-sm font-medium opacity-80">Your Active Number</p>
          </div>
          <p className="text-3xl font-bold tracking-wider my-6 text-center">{activeNumber.number}</p>
          <button 
            onClick={() => onCopy(activeNumber.number)}
            className="btn-press w-full bg-white/20 hover:bg-white/30 text-white font-semibold py-3 rounded-[--radius-md] backdrop-blur-sm transition-all duration-200 flex items-center justify-center gap-2"
          >
            <i className="fa-regular fa-copy"></i>
            Copy Number
          </button>
       </div>
    </div>
  );
};

export default NumbersScreen;
