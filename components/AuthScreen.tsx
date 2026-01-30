
import React from 'react';

interface AuthScreenProps {
  onStart: () => void;
}

const AuthScreen: React.FC<AuthScreenProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-indigo-50 via-white to-indigo-50 p-6 text-center">
      <div className="flex items-center justify-center w-24 h-24 rounded-full bg-indigo-100 mb-8 shadow-md">
        <i className="fa-solid fa-shield-halved text-5xl text-indigo-500"></i>
      </div>
      <h1 className="text-3xl font-bold text-slate-800 mb-4">Stay Anonymous</h1>
      <p className="max-w-sm text-slate-500 mb-12">
        Instantly generate disposable numbers for verification. No SIM card required.
      </p>
      <button
        onClick={onStart}
        className="btn-press w-full max-w-sm py-4 px-6 bg-indigo-600 text-white font-semibold rounded-2xl shadow-lg shadow-indigo-500/50 hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300 transition-all duration-300"
      >
        Start Now
      </button>
    </div>
  );
};

export default AuthScreen;
