
import React from 'react';
import { ToastMessage } from '../types.ts';

const Toast: React.FC<ToastMessage> = ({ message, type }) => {
  const isSuccess = type === 'success';
  const bgColor = isSuccess ? 'bg-emerald-500' : 'bg-rose-500';
  const icon = isSuccess ? 'fa-solid fa-check-circle' : 'fa-solid fa-times-circle';

  return (
    <div 
      className={`fixed top-5 left-1/2 -translate-x-1/2 flex items-center gap-3 px-6 py-3 rounded-full text-white text-sm font-semibold shadow-lg z-50 animate-bounce-in ${bgColor}`}
    >
      <i className={icon}></i>
      <span>{message}</span>
      <style>{`
        @keyframes bounce-in {
          0% { transform: translate(-50%, -100px); opacity: 0; }
          50% { transform: translate(-50%, 10px); opacity: 1; }
          100% { transform: translate(-50%, 0); }
        }
        .animate-bounce-in {
          animation: bounce-in 0.5s forwards;
        }
      `}</style>
    </div>
  );
};

export default Toast;
