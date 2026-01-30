
import React from 'react';
import Spinner from './Spinner.tsx';

const SplashScreen: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-[--bg-body]">
      <div className="text-4xl font-extrabold tracking-tighter" style={{ color: 'var(--primary)' }}>
        AR TEMP
      </div>
      <div className="mt-8">
        <Spinner />
      </div>
      <p className="mt-4 text-sm" style={{ color: 'var(--text-sub)' }}>
        Initializing Secure Link...
      </p>
    </div>
  );
};

export default SplashScreen;
