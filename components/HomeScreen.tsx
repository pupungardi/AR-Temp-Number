
import React from 'react';
import Spinner from './Spinner.tsx';

interface HomeScreenProps {
  regions: { flag: string; code: string }[];
  onGenerate: (region: { flag: string; code: string }) => void;
  isLoading: boolean;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ regions, onGenerate, isLoading }) => {
  return (
    <div className="py-6 space-y-6 fade-in">
      {isLoading && (
        <div className="fixed inset-0 bg-black/30 flex flex-col items-center justify-center z-50">
          <Spinner />
          <p className="text-white mt-4">Allocating Secure Line...</p>
        </div>
      )}
      <div className="bg-[--surface] p-5 rounded-[--radius-lg] shadow-md shadow-slate-200/50">
        <h2 className="text-sm font-semibold text-[--text-sub]">Secure Gateway</h2>
        <div className="flex items-center justify-between mt-2">
          <p className="text-lg font-bold text-[--text-main]">Connection Encrypted</p>
          <div className="flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold">
            <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
            ONLINE
          </div>
        </div>
        <p className="text-xs text-[--text-sub] mt-1">(TLS 1.3)</p>
      </div>
      
      <div>
        <h3 className="text-lg font-bold text-[--text-main] mb-4">Select Region</h3>
        <div className="grid grid-cols-2 gap-4">
          {regions.map((region) => (
            <button
              key={region.flag + region.code}
              onClick={() => onGenerate(region)}
              disabled={isLoading}
              className="btn-press flex items-center justify-center gap-4 p-4 bg-[--surface] rounded-[--radius-md] shadow-sm shadow-slate-200/50 border border-[--border] hover:border-[--primary] transition-all"
            >
              <span className="text-3xl">{region.flag}</span>
              <span className="font-semibold text-sm text-[--text-sub]">{region.code}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;
