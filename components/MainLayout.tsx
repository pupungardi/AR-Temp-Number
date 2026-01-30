
import React from 'react';
import { Route } from '../types.ts';

interface MainLayoutProps {
  children: React.ReactNode;
  currentRoute: Route;
  setRoute: (route: Route) => void;
}

const Header: React.FC = () => (
  <header 
    className="fixed top-0 left-0 right-0 z-10 bg-white/80 backdrop-blur-lg"
    style={{ height: 'var(--header-height)', borderBottom: '1px solid var(--border)' }}
  >
    <div className="flex items-center justify-center h-full">
      <h1 className="text-xl font-bold tracking-tight" style={{ color: 'var(--primary)' }}>AR TEMP</h1>
    </div>
  </header>
);

const BottomNav: React.FC<{ currentRoute: Route; setRoute: (route: Route) => void }> = ({ currentRoute, setRoute }) => {
  const navItems: { route: Route; icon: string; label: string }[] = [
    { route: 'home', icon: 'fa-solid fa-house-chimney', label: 'Home' },
    { route: 'numbers', icon: 'fa-solid fa-phone', label: 'Numbers' },
    { route: 'inbox', icon: 'fa-solid fa-inbox', label: 'Inbox' },
  ];

  return (
    <nav 
      className="fixed bottom-0 left-0 right-0 z-10 bg-white/80 backdrop-blur-lg"
      style={{ height: 'var(--nav-height)', borderTop: '1px solid var(--border)' }}
    >
      <div className="grid grid-cols-3 h-full max-w-md mx-auto">
        {navItems.map(item => (
          <button
            key={item.route}
            onClick={() => setRoute(item.route)}
            className={`flex flex-col items-center justify-center gap-1 transition-colors duration-200 ${
              currentRoute === item.route ? 'text-[--primary]' : 'text-[--text-sub]'
            }`}
          >
            <i className={item.icon}></i>
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

const MainLayout: React.FC<MainLayoutProps> = ({ children, currentRoute, setRoute }) => {
  return (
    <div className="min-h-screen bg-[--bg-body]">
      <Header />
      <main 
        id="main-view" 
        className="pt-[var(--header-height)] pb-[var(--nav-height)] px-4"
      >
        {children}
      </main>
      <BottomNav currentRoute={currentRoute} setRoute={setRoute} />
    </div>
  );
};

export default MainLayout;
